(() => {
    var ki = Uint8Array.fromBase64 || (() => {
        for (var i = new Uint8Array(128), t = 0; t < 64; t++) i[t < 26 ? t + 65 : t < 52 ? t + 71 : t < 62 ? t - 4 : t * 4 - 205] = t;
        return e => {
            for (var n = e.length, o = new Uint8Array((n - (e[n - 1] == "=") - (e[n - 2] == "=")) * 3 / 4 | 0), r = 0, s = 0; r < n;) {
                var a = i[e.charCodeAt(r++)],
                    p = i[e.charCodeAt(r++)],
                    f = i[e.charCodeAt(r++)],
                    u = i[e.charCodeAt(r++)];
                o[s++] = a << 2 | p >> 4, o[s++] = p << 4 | f >> 2, o[s++] = f << 6 | u
            }
            return o
        }
    })();
    var Rh = 0,
        Gu = 1,
        vh = 2;
    var Zu = 1,
        xp = 2,
        ai = 3,
        Fn = 0,
        on = 1,
        Ze = 2,
        zn = 0,
        xo = 1,
        $n = 2,
        qu = 3,
        Qu = 4,
        Lh = 5,
        qi = 100,
        Sh = 101,
        Mh = 102,
        Dh = 103,
        Ih = 104,
        Vh = 200,
        Nh = 201,
        Uh = 202,
        Oh = 203,
        Xa = 204,
        Ya = 205,
        Ph = 206,
        Bh = 207,
        kh = 208,
        Hh = 209,
        Fh = 210,
        zh = 211,
        $h = 212,
        Wh = 213,
        Gh = 214,
        Tp = 0,
        _p = 1,
        Ap = 2,
        To = 3,
        Cp = 4,
        Rp = 5,
        vp = 6,
        Lp = 7,
        Xu = 0,
        Zh = 1,
        qh = 2,
        Di = 0,
        Sp = 1,
        Mp = 2,
        Dp = 3,
        Nr = 4,
        Ip = 5,
        Vp = 6,
        Np = 7,
        Nu = "attached",
        Qh = "detached",
        Yu = 300,
        Uo = 301,
        Oo = 302,
        Up = 303,
        Op = 304,
        Js = 306,
        Jn = 1e3,
        Yn = 1001,
        gr = 1002,
        $e = 1003,
        Pp = 1004;
    var Po = 1005;
    var We = 1006,
        Ur = 1007;
    var xn = 1008;
    var Wn = 1009,
        ju = 1010,
        Ju = 1011,
        Or = 1012,
        Bp = 1013,
        Ji = 1014,
        Dn = 1015,
        hn = 1016,
        kp = 1017,
        Hp = 1018,
        Pr = 1020,
        Ku = 35902,
        tl = 35899,
        el = 1021,
        nl = 1022,
        Tn = 1023,
        br = 1026,
        Br = 1027,
        Fp = 1028,
        zp = 1029,
        il = 1030,
        $p = 1031;
    var Wp = 1033,
        Ks = 33776,
        ta = 33777,
        ea = 33778,
        na = 33779,
        Gp = 35840,
        Zp = 35841,
        qp = 35842,
        Qp = 35843,
        Xp = 36196,
        Yp = 37492,
        jp = 37496,
        Jp = 37808,
        Kp = 37809,
        tf = 37810,
        ef = 37811,
        nf = 37812,
        of = 37813,
        rf = 37814,
        sf = 37815,
        af = 37816,
        pf = 37817,
        ff = 37818,
        uf = 37819,
        lf = 37820,
        cf = 37821,
        hf = 36492,
        mf = 36494,
        df = 36495,
        yf = 36283,
        gf = 36284,
        bf = 36285,
        wf = 36286,
        Ef = 2200,
        xf = 2201,
        Xh = 2202,
        _o = 2300,
        Ao = 2301,
        Qa = 2302,
        wo = 2400,
        Eo = 2401,
        ys = 2402,
        Tf = 2500,
        Yh = 2501,
        ol = 0,
        ia = 1,
        kr = 2,
        jh = 3200,
        Jh = 3201;
    var rl = 0,
        Kh = 1,
        Ii = "",
        Ue = "srgb",
        Ge = "srgb-linear",
        gs = "linear",
        fe = "srgb";
    var bo = 7680;
    var Uu = 519,
        t2 = 512,
        e2 = 513,
        n2 = 514,
        sl = 515,
        i2 = 516,
        o2 = 517,
        r2 = 518,
        s2 = 519,
        ja = 35044,
        _f = 35048;
    var al = "300 es",
        Hn = 2e3,
        bs = 2001;
    var Kn = class {
            addEventListener(t, e) {
                this._listeners === void 0 && (this._listeners = {});
                let n = this._listeners;
                n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e)
            }
            hasEventListener(t, e) {
                let n = this._listeners;
                return n === void 0 ? !1 : n[t] !== void 0 && n[t].indexOf(e) !== -1
            }
            removeEventListener(t, e) {
                let n = this._listeners;
                if (n === void 0) return;
                let o = n[t];
                if (o !== void 0) {
                    let r = o.indexOf(e);
                    r !== -1 && o.splice(r, 1)
                }
            }
            dispatchEvent(t) {
                let e = this._listeners;
                if (e === void 0) return;
                let n = e[t.type];
                if (n !== void 0) {
                    t.target = this;
                    let o = n.slice(0);
                    for (let r = 0, s = o.length; r < s; r++) o[r].call(this, t);
                    t.target = null
                }
            }
        },
        Ye = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"],
        kc = 1234567,
        cs = Math.PI / 180,
        Co = 180 / Math.PI;

    function Mn() {
        let i = Math.random() * 4294967295 | 0,
            t = Math.random() * 4294967295 | 0,
            e = Math.random() * 4294967295 | 0,
            n = Math.random() * 4294967295 | 0;
        return (Ye[i & 255] + Ye[i >> 8 & 255] + Ye[i >> 16 & 255] + Ye[i >> 24 & 255] + "-" + Ye[t & 255] + Ye[t >> 8 & 255] + "-" + Ye[t >> 16 & 15 | 64] + Ye[t >> 24 & 255] + "-" + Ye[e & 63 | 128] + Ye[e >> 8 & 255] + "-" + Ye[e >> 16 & 255] + Ye[e >> 24 & 255] + Ye[n & 255] + Ye[n >> 8 & 255] + Ye[n >> 16 & 255] + Ye[n >> 24 & 255]).toLowerCase()
    }

    function Qt(i, t, e) {
        return Math.max(t, Math.min(e, i))
    }

    function pl(i, t) {
        return (i % t + t) % t
    }

    function Gm(i, t, e, n, o) {
        return n + (i - t) * (o - n) / (e - t)
    }

    function Zm(i, t, e) {
        return i !== t ? (e - i) / (t - i) : 0
    }

    function hs(i, t, e) {
        return (1 - e) * i + e * t
    }

    function qm(i, t, e, n) {
        return hs(i, t, 1 - Math.exp(-e * n))
    }

    function Qm(i, t = 1) {
        return t - Math.abs(pl(i, t * 2) - t)
    }

    function Xm(i, t, e) {
        return i <= t ? 0 : i >= e ? 1 : (i = (i - t) / (e - t), i * i * (3 - 2 * i))
    }

    function Ym(i, t, e) {
        return i <= t ? 0 : i >= e ? 1 : (i = (i - t) / (e - t), i * i * i * (i * (i * 6 - 15) + 10))
    }

    function jm(i, t) {
        return i + Math.floor(Math.random() * (t - i + 1))
    }

    function Jm(i, t) {
        return i + Math.random() * (t - i)
    }

    function Km(i) {
        return i * (.5 - Math.random())
    }

    function td(i) {
        i !== void 0 && (kc = i);
        let t = kc += 1831565813;
        return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296
    }

    function ed(i) {
        return i * cs
    }

    function nd(i) {
        return i * Co
    }

    function id(i) {
        return (i & i - 1) === 0 && i !== 0
    }

    function od(i) {
        return Math.pow(2, Math.ceil(Math.log(i) / Math.LN2))
    }

    function rd(i) {
        return Math.pow(2, Math.floor(Math.log(i) / Math.LN2))
    }

    function sd(i, t, e, n, o) {
        let r = Math.cos,
            s = Math.sin,
            a = r(e / 2),
            p = s(e / 2),
            f = r((t + n) / 2),
            u = s((t + n) / 2),
            l = r((t - n) / 2),
            c = s((t - n) / 2),
            h = r((n - t) / 2),
            y = s((n - t) / 2);
        switch (o) {
            case "XYX":
                i.set(a * u, p * l, p * c, a * f);
                break;
            case "YZY":
                i.set(p * c, a * u, p * l, a * f);
                break;
            case "ZXZ":
                i.set(p * l, p * c, a * u, a * f);
                break;
            case "XZX":
                i.set(a * u, p * y, p * h, a * f);
                break;
            case "YXY":
                i.set(p * h, a * u, p * y, a * f);
                break;
            case "ZYZ":
                i.set(p * y, p * h, a * u, a * f);
                break;
            default:
                console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + o)
        }
    }

    function kn(i, t) {
        switch (t.constructor) {
            case Float32Array:
                return i;
            case Uint32Array:
                return i / 4294967295;
            case Uint16Array:
                return i / 65535;
            case Uint8Array:
                return i / 255;
            case Int32Array:
                return Math.max(i / 2147483647, -1);
            case Int16Array:
                return Math.max(i / 32767, -1);
            case Int8Array:
                return Math.max(i / 127, -1);
            default:
                throw new Error("Invalid component type.")
        }
    }

    function he(i, t) {
        switch (t.constructor) {
            case Float32Array:
                return i;
            case Uint32Array:
                return Math.round(i * 4294967295);
            case Uint16Array:
                return Math.round(i * 65535);
            case Uint8Array:
                return Math.round(i * 255);
            case Int32Array:
                return Math.round(i * 2147483647);
            case Int16Array:
                return Math.round(i * 32767);
            case Int8Array:
                return Math.round(i * 127);
            default:
                throw new Error("Invalid component type.")
        }
    }
    var fl = {
            DEG2RAD: cs,
            RAD2DEG: Co,
            generateUUID: Mn,
            clamp: Qt,
            euclideanModulo: pl,
            mapLinear: Gm,
            inverseLerp: Zm,
            lerp: hs,
            damp: qm,
            pingpong: Qm,
            smoothstep: Xm,
            smootherstep: Ym,
            randInt: jm,
            randFloat: Jm,
            randFloatSpread: Km,
            seededRandom: td,
            degToRad: ed,
            radToDeg: nd,
            isPowerOfTwo: id,
            ceilPowerOfTwo: od,
            floorPowerOfTwo: rd,
            setQuaternionFromProperEuler: sd,
            normalize: he,
            denormalize: kn
        },
        at = class i {
            constructor(t = 0, e = 0) {
                i.prototype.isVector2 = !0, this.x = t, this.y = e
            }
            get width() {
                return this.x
            }
            set width(t) {
                this.x = t
            }
            get height() {
                return this.y
            }
            set height(t) {
                this.y = t
            }
            set(t, e) {
                return this.x = t, this.y = e, this
            }
            setScalar(t) {
                return this.x = t, this.y = t, this
            }
            setX(t) {
                return this.x = t, this
            }
            setY(t) {
                return this.y = t, this
            }
            setComponent(t, e) {
                switch (t) {
                    case 0:
                        this.x = e;
                        break;
                    case 1:
                        this.y = e;
                        break;
                    default:
                        throw new Error("index is out of range: " + t)
                }
                return this
            }
            getComponent(t) {
                switch (t) {
                    case 0:
                        return this.x;
                    case 1:
                        return this.y;
                    default:
                        throw new Error("index is out of range: " + t)
                }
            }
            clone() {
                return new this.constructor(this.x, this.y)
            }
            copy(t) {
                return this.x = t.x, this.y = t.y, this
            }
            add(t) {
                return this.x += t.x, this.y += t.y, this
            }
            addScalar(t) {
                return this.x += t, this.y += t, this
            }
            addVectors(t, e) {
                return this.x = t.x + e.x, this.y = t.y + e.y, this
            }
            addScaledVector(t, e) {
                return this.x += t.x * e, this.y += t.y * e, this
            }
            sub(t) {
                return this.x -= t.x, this.y -= t.y, this
            }
            subScalar(t) {
                return this.x -= t, this.y -= t, this
            }
            subVectors(t, e) {
                return this.x = t.x - e.x, this.y = t.y - e.y, this
            }
            multiply(t) {
                return this.x *= t.x, this.y *= t.y, this
            }
            multiplyScalar(t) {
                return this.x *= t, this.y *= t, this
            }
            divide(t) {
                return this.x /= t.x, this.y /= t.y, this
            }
            divideScalar(t) {
                return this.multiplyScalar(1 / t)
            }
            applyMatrix3(t) {
                let e = this.x,
                    n = this.y,
                    o = t.elements;
                return this.x = o[0] * e + o[3] * n + o[6], this.y = o[1] * e + o[4] * n + o[7], this
            }
            min(t) {
                return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this
            }
            max(t) {
                return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this
            }
            clamp(t, e) {
                return this.x = Qt(this.x, t.x, e.x), this.y = Qt(this.y, t.y, e.y), this
            }
            clampScalar(t, e) {
                return this.x = Qt(this.x, t, e), this.y = Qt(this.y, t, e), this
            }
            clampLength(t, e) {
                let n = this.length();
                return this.divideScalar(n || 1).multiplyScalar(Qt(n, t, e))
            }
            floor() {
                return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this
            }
            ceil() {
                return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this
            }
            round() {
                return this.x = Math.round(this.x), this.y = Math.round(this.y), this
            }
            roundToZero() {
                return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this
            }
            negate() {
                return this.x = -this.x, this.y = -this.y, this
            }
            dot(t) {
                return this.x * t.x + this.y * t.y
            }
            cross(t) {
                return this.x * t.y - this.y * t.x
            }
            lengthSq() {
                return this.x * this.x + this.y * this.y
            }
            length() {
                return Math.sqrt(this.x * this.x + this.y * this.y)
            }
            manhattanLength() {
                return Math.abs(this.x) + Math.abs(this.y)
            }
            normalize() {
                return this.divideScalar(this.length() || 1)
            }
            angle() {
                return Math.atan2(-this.y, -this.x) + Math.PI
            }
            angleTo(t) {
                let e = Math.sqrt(this.lengthSq() * t.lengthSq());
                if (e === 0) return Math.PI / 2;
                let n = this.dot(t) / e;
                return Math.acos(Qt(n, -1, 1))
            }
            distanceTo(t) {
                return Math.sqrt(this.distanceToSquared(t))
            }
            distanceToSquared(t) {
                let e = this.x - t.x,
                    n = this.y - t.y;
                return e * e + n * n
            }
            manhattanDistanceTo(t) {
                return Math.abs(this.x - t.x) + Math.abs(this.y - t.y)
            }
            setLength(t) {
                return this.normalize().multiplyScalar(t)
            }
            lerp(t, e) {
                return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this
            }
            lerpVectors(t, e, n) {
                return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this
            }
            equals(t) {
                return t.x === this.x && t.y === this.y
            }
            fromArray(t, e = 0) {
                return this.x = t[e], this.y = t[e + 1], this
            }
            toArray(t = [], e = 0) {
                return t[e] = this.x, t[e + 1] = this.y, t
            }
            fromBufferAttribute(t, e) {
                return this.x = t.getX(e), this.y = t.getY(e), this
            }
            rotateAround(t, e) {
                let n = Math.cos(e),
                    o = Math.sin(e),
                    r = this.x - t.x,
                    s = this.y - t.y;
                return this.x = r * n - s * o + t.x, this.y = r * o + s * n + t.y, this
            }
            random() {
                return this.x = Math.random(), this.y = Math.random(), this
            }*[Symbol.iterator]() {
                yield this.x, yield this.y
            }
        },
        ze = class {
            constructor(t = 0, e = 0, n = 0, o = 1) {
                this.isQuaternion = !0, this._x = t, this._y = e, this._z = n, this._w = o
            }
            static slerpFlat(t, e, n, o, r, s, a) {
                let p = n[o + 0],
                    f = n[o + 1],
                    u = n[o + 2],
                    l = n[o + 3],
                    c = r[s + 0],
                    h = r[s + 1],
                    y = r[s + 2],
                    g = r[s + 3];
                if (a === 0) {
                    t[e + 0] = p, t[e + 1] = f, t[e + 2] = u, t[e + 3] = l;
                    return
                }
                if (a === 1) {
                    t[e + 0] = c, t[e + 1] = h, t[e + 2] = y, t[e + 3] = g;
                    return
                }
                if (l !== g || p !== c || f !== h || u !== y) {
                    let d = 1 - a,
                        m = p * c + f * h + u * y + l * g,
                        x = m >= 0 ? 1 : -1,
                        E = 1 - m * m;
                    if (E > Number.EPSILON) {
                        let S = Math.sqrt(E),
                            v = Math.atan2(S, m * x);
                        d = Math.sin(d * v) / S, a = Math.sin(a * v) / S
                    }
                    let b = a * x;
                    if (p = p * d + c * b, f = f * d + h * b, u = u * d + y * b, l = l * d + g * b, d === 1 - a) {
                        let S = 1 / Math.sqrt(p * p + f * f + u * u + l * l);
                        p *= S, f *= S, u *= S, l *= S
                    }
                }
                t[e] = p, t[e + 1] = f, t[e + 2] = u, t[e + 3] = l
            }
            static multiplyQuaternionsFlat(t, e, n, o, r, s) {
                let a = n[o],
                    p = n[o + 1],
                    f = n[o + 2],
                    u = n[o + 3],
                    l = r[s],
                    c = r[s + 1],
                    h = r[s + 2],
                    y = r[s + 3];
                return t[e] = a * y + u * l + p * h - f * c, t[e + 1] = p * y + u * c + f * l - a * h, t[e + 2] = f * y + u * h + a * c - p * l, t[e + 3] = u * y - a * l - p * c - f * h, t
            }
            get x() {
                return this._x
            }
            set x(t) {
                this._x = t, this._onChangeCallback()
            }
            get y() {
                return this._y
            }
            set y(t) {
                this._y = t, this._onChangeCallback()
            }
            get z() {
                return this._z
            }
            set z(t) {
                this._z = t, this._onChangeCallback()
            }
            get w() {
                return this._w
            }
            set w(t) {
                this._w = t, this._onChangeCallback()
            }
            set(t, e, n, o) {
                return this._x = t, this._y = e, this._z = n, this._w = o, this._onChangeCallback(), this
            }
            clone() {
                return new this.constructor(this._x, this._y, this._z, this._w)
            }
            copy(t) {
                return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this
            }
            setFromEuler(t, e = !0) {
                let n = t._x,
                    o = t._y,
                    r = t._z,
                    s = t._order,
                    a = Math.cos,
                    p = Math.sin,
                    f = a(n / 2),
                    u = a(o / 2),
                    l = a(r / 2),
                    c = p(n / 2),
                    h = p(o / 2),
                    y = p(r / 2);
                switch (s) {
                    case "XYZ":
                        this._x = c * u * l + f * h * y, this._y = f * h * l - c * u * y, this._z = f * u * y + c * h * l, this._w = f * u * l - c * h * y;
                        break;
                    case "YXZ":
                        this._x = c * u * l + f * h * y, this._y = f * h * l - c * u * y, this._z = f * u * y - c * h * l, this._w = f * u * l + c * h * y;
                        break;
                    case "ZXY":
                        this._x = c * u * l - f * h * y, this._y = f * h * l + c * u * y, this._z = f * u * y + c * h * l, this._w = f * u * l - c * h * y;
                        break;
                    case "ZYX":
                        this._x = c * u * l - f * h * y, this._y = f * h * l + c * u * y, this._z = f * u * y - c * h * l, this._w = f * u * l + c * h * y;
                        break;
                    case "YZX":
                        this._x = c * u * l + f * h * y, this._y = f * h * l + c * u * y, this._z = f * u * y - c * h * l, this._w = f * u * l - c * h * y;
                        break;
                    case "XZY":
                        this._x = c * u * l - f * h * y, this._y = f * h * l - c * u * y, this._z = f * u * y + c * h * l, this._w = f * u * l + c * h * y;
                        break;
                    default:
                        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + s)
                }
                return e === !0 && this._onChangeCallback(), this
            }
            setFromAxisAngle(t, e) {
                let n = e / 2,
                    o = Math.sin(n);
                return this._x = t.x * o, this._y = t.y * o, this._z = t.z * o, this._w = Math.cos(n), this._onChangeCallback(), this
            }
            setFromRotationMatrix(t) {
                let e = t.elements,
                    n = e[0],
                    o = e[4],
                    r = e[8],
                    s = e[1],
                    a = e[5],
                    p = e[9],
                    f = e[2],
                    u = e[6],
                    l = e[10],
                    c = n + a + l;
                if (c > 0) {
                    let h = .5 / Math.sqrt(c + 1);
                    this._w = .25 / h, this._x = (u - p) * h, this._y = (r - f) * h, this._z = (s - o) * h
                } else if (n > a && n > l) {
                    let h = 2 * Math.sqrt(1 + n - a - l);
                    this._w = (u - p) / h, this._x = .25 * h, this._y = (o + s) / h, this._z = (r + f) / h
                } else if (a > l) {
                    let h = 2 * Math.sqrt(1 + a - n - l);
                    this._w = (r - f) / h, this._x = (o + s) / h, this._y = .25 * h, this._z = (p + u) / h
                } else {
                    let h = 2 * Math.sqrt(1 + l - n - a);
                    this._w = (s - o) / h, this._x = (r + f) / h, this._y = (p + u) / h, this._z = .25 * h
                }
                return this._onChangeCallback(), this
            }
            setFromUnitVectors(t, e) {
                let n = t.dot(e) + 1;
                return n < 1e-8 ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize()
            }
            angleTo(t) {
                return 2 * Math.acos(Math.abs(Qt(this.dot(t), -1, 1)))
            }
            rotateTowards(t, e) {
                let n = this.angleTo(t);
                if (n === 0) return this;
                let o = Math.min(1, e / n);
                return this.slerp(t, o), this
            }
            identity() {
                return this.set(0, 0, 0, 1)
            }
            invert() {
                return this.conjugate()
            }
            conjugate() {
                return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this
            }
            dot(t) {
                return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w
            }
            lengthSq() {
                return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
            }
            length() {
                return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w)
            }
            normalize() {
                let t = this.length();
                return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this
            }
            multiply(t) {
                return this.multiplyQuaternions(this, t)
            }
            premultiply(t) {
                return this.multiplyQuaternions(t, this)
            }
            multiplyQuaternions(t, e) {
                let n = t._x,
                    o = t._y,
                    r = t._z,
                    s = t._w,
                    a = e._x,
                    p = e._y,
                    f = e._z,
                    u = e._w;
                return this._x = n * u + s * a + o * f - r * p, this._y = o * u + s * p + r * a - n * f, this._z = r * u + s * f + n * p - o * a, this._w = s * u - n * a - o * p - r * f, this._onChangeCallback(), this
            }
            slerp(t, e) {
                if (e === 0) return this;
                if (e === 1) return this.copy(t);
                let n = this._x,
                    o = this._y,
                    r = this._z,
                    s = this._w,
                    a = s * t._w + n * t._x + o * t._y + r * t._z;
                if (a < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, a = -a) : this.copy(t), a >= 1) return this._w = s, this._x = n, this._y = o, this._z = r, this;
                let p = 1 - a * a;
                if (p <= Number.EPSILON) {
                    let h = 1 - e;
                    return this._w = h * s + e * this._w, this._x = h * n + e * this._x, this._y = h * o + e * this._y, this._z = h * r + e * this._z, this.normalize(), this
                }
                let f = Math.sqrt(p),
                    u = Math.atan2(f, a),
                    l = Math.sin((1 - e) * u) / f,
                    c = Math.sin(e * u) / f;
                return this._w = s * l + this._w * c, this._x = n * l + this._x * c, this._y = o * l + this._y * c, this._z = r * l + this._z * c, this._onChangeCallback(), this
            }
            slerpQuaternions(t, e, n) {
                return this.copy(t).slerp(e, n)
            }
            random() {
                let t = 2 * Math.PI * Math.random(),
                    e = 2 * Math.PI * Math.random(),
                    n = Math.random(),
                    o = Math.sqrt(1 - n),
                    r = Math.sqrt(n);
                return this.set(o * Math.sin(t), o * Math.cos(t), r * Math.sin(e), r * Math.cos(e))
            }
            equals(t) {
                return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w
            }
            fromArray(t, e = 0) {
                return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this
            }
            toArray(t = [], e = 0) {
                return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t
            }
            fromBufferAttribute(t, e) {
                return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this
            }
            toJSON() {
                return this.toArray()
            }
            _onChange(t) {
                return this._onChangeCallback = t, this
            }
            _onChangeCallback() {}*[Symbol.iterator]() {
                yield this._x, yield this._y, yield this._z, yield this._w
            }
        },
        D = class i {
            constructor(t = 0, e = 0, n = 0) {
                i.prototype.isVector3 = !0, this.x = t, this.y = e, this.z = n
            }
            set(t, e, n) {
                return n === void 0 && (n = this.z), this.x = t, this.y = e, this.z = n, this
            }
            setScalar(t) {
                return this.x = t, this.y = t, this.z = t, this
            }
            setX(t) {
                return this.x = t, this
            }
            setY(t) {
                return this.y = t, this
            }
            setZ(t) {
                return this.z = t, this
            }
            setComponent(t, e) {
                switch (t) {
                    case 0:
                        this.x = e;
                        break;
                    case 1:
                        this.y = e;
                        break;
                    case 2:
                        this.z = e;
                        break;
                    default:
                        throw new Error("index is out of range: " + t)
                }
                return this
            }
            getComponent(t) {
                switch (t) {
                    case 0:
                        return this.x;
                    case 1:
                        return this.y;
                    case 2:
                        return this.z;
                    default:
                        throw new Error("index is out of range: " + t)
                }
            }
            clone() {
                return new this.constructor(this.x, this.y, this.z)
            }
            copy(t) {
                return this.x = t.x, this.y = t.y, this.z = t.z, this
            }
            add(t) {
                return this.x += t.x, this.y += t.y, this.z += t.z, this
            }
            addScalar(t) {
                return this.x += t, this.y += t, this.z += t, this
            }
            addVectors(t, e) {
                return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this
            }
            addScaledVector(t, e) {
                return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this
            }
            sub(t) {
                return this.x -= t.x, this.y -= t.y, this.z -= t.z, this
            }
            subScalar(t) {
                return this.x -= t, this.y -= t, this.z -= t, this
            }
            subVectors(t, e) {
                return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this
            }
            multiply(t) {
                return this.x *= t.x, this.y *= t.y, this.z *= t.z, this
            }
            multiplyScalar(t) {
                return this.x *= t, this.y *= t, this.z *= t, this
            }
            multiplyVectors(t, e) {
                return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this
            }
            applyEuler(t) {
                return this.applyQuaternion(Hc.setFromEuler(t))
            }
            applyAxisAngle(t, e) {
                return this.applyQuaternion(Hc.setFromAxisAngle(t, e))
            }
            applyMatrix3(t) {
                let e = this.x,
                    n = this.y,
                    o = this.z,
                    r = t.elements;
                return this.x = r[0] * e + r[3] * n + r[6] * o, this.y = r[1] * e + r[4] * n + r[7] * o, this.z = r[2] * e + r[5] * n + r[8] * o, this
            }
            applyNormalMatrix(t) {
                return this.applyMatrix3(t).normalize()
            }
            applyMatrix4(t) {
                let e = this.x,
                    n = this.y,
                    o = this.z,
                    r = t.elements,
                    s = 1 / (r[3] * e + r[7] * n + r[11] * o + r[15]);
                return this.x = (r[0] * e + r[4] * n + r[8] * o + r[12]) * s, this.y = (r[1] * e + r[5] * n + r[9] * o + r[13]) * s, this.z = (r[2] * e + r[6] * n + r[10] * o + r[14]) * s, this
            }
            applyQuaternion(t) {
                let e = this.x,
                    n = this.y,
                    o = this.z,
                    r = t.x,
                    s = t.y,
                    a = t.z,
                    p = t.w,
                    f = 2 * (s * o - a * n),
                    u = 2 * (a * e - r * o),
                    l = 2 * (r * n - s * e);
                return this.x = e + p * f + s * l - a * u, this.y = n + p * u + a * f - r * l, this.z = o + p * l + r * u - s * f, this
            }
            project(t) {
                return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)
            }
            unproject(t) {
                return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)
            }
            transformDirection(t) {
                let e = this.x,
                    n = this.y,
                    o = this.z,
                    r = t.elements;
                return this.x = r[0] * e + r[4] * n + r[8] * o, this.y = r[1] * e + r[5] * n + r[9] * o, this.z = r[2] * e + r[6] * n + r[10] * o, this.normalize()
            }
            divide(t) {
                return this.x /= t.x, this.y /= t.y, this.z /= t.z, this
            }
            divideScalar(t) {
                return this.multiplyScalar(1 / t)
            }
            min(t) {
                return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this
            }
            max(t) {
                return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this
            }
            clamp(t, e) {
                return this.x = Qt(this.x, t.x, e.x), this.y = Qt(this.y, t.y, e.y), this.z = Qt(this.z, t.z, e.z), this
            }
            clampScalar(t, e) {
                return this.x = Qt(this.x, t, e), this.y = Qt(this.y, t, e), this.z = Qt(this.z, t, e), this
            }
            clampLength(t, e) {
                let n = this.length();
                return this.divideScalar(n || 1).multiplyScalar(Qt(n, t, e))
            }
            floor() {
                return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this
            }
            ceil() {
                return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this
            }
            round() {
                return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this
            }
            roundToZero() {
                return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this
            }
            negate() {
                return this.x = -this.x, this.y = -this.y, this.z = -this.z, this
            }
            dot(t) {
                return this.x * t.x + this.y * t.y + this.z * t.z
            }
            lengthSq() {
                return this.x * this.x + this.y * this.y + this.z * this.z
            }
            length() {
                return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z)
            }
            manhattanLength() {
                return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z)
            }
            normalize() {
                return this.divideScalar(this.length() || 1)
            }
            setLength(t) {
                return this.normalize().multiplyScalar(t)
            }
            lerp(t, e) {
                return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this
            }
            lerpVectors(t, e, n) {
                return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this
            }
            cross(t) {
                return this.crossVectors(this, t)
            }
            crossVectors(t, e) {
                let n = t.x,
                    o = t.y,
                    r = t.z,
                    s = e.x,
                    a = e.y,
                    p = e.z;
                return this.x = o * p - r * a, this.y = r * s - n * p, this.z = n * a - o * s, this
            }
            projectOnVector(t) {
                let e = t.lengthSq();
                if (e === 0) return this.set(0, 0, 0);
                let n = t.dot(this) / e;
                return this.copy(t).multiplyScalar(n)
            }
            projectOnPlane(t) {
                return ou.copy(this).projectOnVector(t), this.sub(ou)
            }
            reflect(t) {
                return this.sub(ou.copy(t).multiplyScalar(2 * this.dot(t)))
            }
            angleTo(t) {
                let e = Math.sqrt(this.lengthSq() * t.lengthSq());
                if (e === 0) return Math.PI / 2;
                let n = this.dot(t) / e;
                return Math.acos(Qt(n, -1, 1))
            }
            distanceTo(t) {
                return Math.sqrt(this.distanceToSquared(t))
            }
            distanceToSquared(t) {
                let e = this.x - t.x,
                    n = this.y - t.y,
                    o = this.z - t.z;
                return e * e + n * n + o * o
            }
            manhattanDistanceTo(t) {
                return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z)
            }
            setFromSpherical(t) {
                return this.setFromSphericalCoords(t.radius, t.phi, t.theta)
            }
            setFromSphericalCoords(t, e, n) {
                let o = Math.sin(e) * t;
                return this.x = o * Math.sin(n), this.y = Math.cos(e) * t, this.z = o * Math.cos(n), this
            }
            setFromCylindrical(t) {
                return this.setFromCylindricalCoords(t.radius, t.theta, t.y)
            }
            setFromCylindricalCoords(t, e, n) {
                return this.x = t * Math.sin(e), this.y = n, this.z = t * Math.cos(e), this
            }
            setFromMatrixPosition(t) {
                let e = t.elements;
                return this.x = e[12], this.y = e[13], this.z = e[14], this
            }
            setFromMatrixScale(t) {
                let e = this.setFromMatrixColumn(t, 0).length(),
                    n = this.setFromMatrixColumn(t, 1).length(),
                    o = this.setFromMatrixColumn(t, 2).length();
                return this.x = e, this.y = n, this.z = o, this
            }
            setFromMatrixColumn(t, e) {
                return this.fromArray(t.elements, e * 4)
            }
            setFromMatrix3Column(t, e) {
                return this.fromArray(t.elements, e * 3)
            }
            setFromEuler(t) {
                return this.x = t._x, this.y = t._y, this.z = t._z, this
            }
            setFromColor(t) {
                return this.x = t.r, this.y = t.g, this.z = t.b, this
            }
            equals(t) {
                return t.x === this.x && t.y === this.y && t.z === this.z
            }
            fromArray(t, e = 0) {
                return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this
            }
            toArray(t = [], e = 0) {
                return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t
            }
            fromBufferAttribute(t, e) {
                return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this
            }
            random() {
                return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this
            }
            randomDirection() {
                let t = Math.random() * Math.PI * 2,
                    e = Math.random() * 2 - 1,
                    n = Math.sqrt(1 - e * e);
                return this.x = n * Math.cos(t), this.y = e, this.z = n * Math.sin(t), this
            }*[Symbol.iterator]() {
                yield this.x, yield this.y, yield this.z
            }
        },
        ou = new D,
        Hc = new ze,
        Zt = class i {
            constructor(t, e, n, o, r, s, a, p, f) {
                i.prototype.isMatrix3 = !0, this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], t !== void 0 && this.set(t, e, n, o, r, s, a, p, f)
            }
            set(t, e, n, o, r, s, a, p, f) {
                let u = this.elements;
                return u[0] = t, u[1] = o, u[2] = a, u[3] = e, u[4] = r, u[5] = p, u[6] = n, u[7] = s, u[8] = f, this
            }
            identity() {
                return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this
            }
            copy(t) {
                let e = this.elements,
                    n = t.elements;
                return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], this
            }
            extractBasis(t, e, n) {
                return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this
            }
            setFromMatrix4(t) {
                let e = t.elements;
                return this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]), this
            }
            multiply(t) {
                return this.multiplyMatrices(this, t)
            }
            premultiply(t) {
                return this.multiplyMatrices(t, this)
            }
            multiplyMatrices(t, e) {
                let n = t.elements,
                    o = e.elements,
                    r = this.elements,
                    s = n[0],
                    a = n[3],
                    p = n[6],
                    f = n[1],
                    u = n[4],
                    l = n[7],
                    c = n[2],
                    h = n[5],
                    y = n[8],
                    g = o[0],
                    d = o[3],
                    m = o[6],
                    x = o[1],
                    E = o[4],
                    b = o[7],
                    S = o[2],
                    v = o[5],
                    L = o[8];
                return r[0] = s * g + a * x + p * S, r[3] = s * d + a * E + p * v, r[6] = s * m + a * b + p * L, r[1] = f * g + u * x + l * S, r[4] = f * d + u * E + l * v, r[7] = f * m + u * b + l * L, r[2] = c * g + h * x + y * S, r[5] = c * d + h * E + y * v, r[8] = c * m + h * b + y * L, this
            }
            multiplyScalar(t) {
                let e = this.elements;
                return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this
            }
            determinant() {
                let t = this.elements,
                    e = t[0],
                    n = t[1],
                    o = t[2],
                    r = t[3],
                    s = t[4],
                    a = t[5],
                    p = t[6],
                    f = t[7],
                    u = t[8];
                return e * s * u - e * a * f - n * r * u + n * a * p + o * r * f - o * s * p
            }
            invert() {
                let t = this.elements,
                    e = t[0],
                    n = t[1],
                    o = t[2],
                    r = t[3],
                    s = t[4],
                    a = t[5],
                    p = t[6],
                    f = t[7],
                    u = t[8],
                    l = u * s - a * f,
                    c = a * p - u * r,
                    h = f * r - s * p,
                    y = e * l + n * c + o * h;
                if (y === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
                let g = 1 / y;
                return t[0] = l * g, t[1] = (o * f - u * n) * g, t[2] = (a * n - o * s) * g, t[3] = c * g, t[4] = (u * e - o * p) * g, t[5] = (o * r - a * e) * g, t[6] = h * g, t[7] = (n * p - f * e) * g, t[8] = (s * e - n * r) * g, this
            }
            transpose() {
                let t, e = this.elements;
                return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this
            }
            getNormalMatrix(t) {
                return this.setFromMatrix4(t).invert().transpose()
            }
            transposeIntoArray(t) {
                let e = this.elements;
                return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this
            }
            setUvTransform(t, e, n, o, r, s, a) {
                let p = Math.cos(r),
                    f = Math.sin(r);
                return this.set(n * p, n * f, -n * (p * s + f * a) + s + t, -o * f, o * p, -o * (-f * s + p * a) + a + e, 0, 0, 1), this
            }
            scale(t, e) {
                return this.premultiply(ru.makeScale(t, e)), this
            }
            rotate(t) {
                return this.premultiply(ru.makeRotation(-t)), this
            }
            translate(t, e) {
                return this.premultiply(ru.makeTranslation(t, e)), this
            }
            makeTranslation(t, e) {
                return t.isVector2 ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1) : this.set(1, 0, t, 0, 1, e, 0, 0, 1), this
            }
            makeRotation(t) {
                let e = Math.cos(t),
                    n = Math.sin(t);
                return this.set(e, -n, 0, n, e, 0, 0, 0, 1), this
            }
            makeScale(t, e) {
                return this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this
            }
            equals(t) {
                let e = this.elements,
                    n = t.elements;
                for (let o = 0; o < 9; o++)
                    if (e[o] !== n[o]) return !1;
                return !0
            }
            fromArray(t, e = 0) {
                for (let n = 0; n < 9; n++) this.elements[n] = t[n + e];
                return this
            }
            toArray(t = [], e = 0) {
                let n = this.elements;
                return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t
            }
            clone() {
                return new this.constructor().fromArray(this.elements)
            }
        },
        ru = new Zt;

    function ul(i) {
        for (let t = i.length - 1; t >= 0; --t)
            if (i[t] >= 65535) return !0;
        return !1
    }

    function wr(i) {
        return document.createElementNS("http://www.w3.org/1999/xhtml", i)
    }

    function a2() {
        let i = wr("canvas");
        return i.style.display = "block", i
    }
    var Fc = {};

    function Er(i) {
        i in Fc || (Fc[i] = !0, console.warn(i))
    }

    function p2(i, t, e) {
        return new Promise(function(n, o) {
            function r() {
                switch (i.clientWaitSync(t, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
                    case i.WAIT_FAILED:
                        o();
                        break;
                    case i.TIMEOUT_EXPIRED:
                        setTimeout(r, e);
                        break;
                    default:
                        n()
                }
            }
            setTimeout(r, e)
        })
    }
    var zc = new Zt().set(.4123908, .3575843, .1804808, .212639, .7151687, .0721923, .0193308, .1191948, .9505322),
        $c = new Zt().set(3.2409699, -1.5373832, -.4986108, -.9692436, 1.8759675, .0415551, .0556301, -.203977, 1.0569715);

    function ad() {
        let i = {
                enabled: !0,
                workingColorSpace: Ge,
                spaces: {},
                convert: function(o, r, s) {
                    return this.enabled === !1 || r === s || !r || !s || (this.spaces[r].transfer === fe && (o.r = _i(o.r), o.g = _i(o.g), o.b = _i(o.b)), this.spaces[r].primaries !== this.spaces[s].primaries && (o.applyMatrix3(this.spaces[r].toXYZ), o.applyMatrix3(this.spaces[s].fromXYZ)), this.spaces[s].transfer === fe && (o.r = dr(o.r), o.g = dr(o.g), o.b = dr(o.b))), o
                },
                workingToColorSpace: function(o, r) {
                    return this.convert(o, this.workingColorSpace, r)
                },
                colorSpaceToWorking: function(o, r) {
                    return this.convert(o, r, this.workingColorSpace)
                },
                getPrimaries: function(o) {
                    return this.spaces[o].primaries
                },
                getTransfer: function(o) {
                    return o === Ii ? gs : this.spaces[o].transfer
                },
                getToneMappingMode: function(o) {
                    return this.spaces[o].outputColorSpaceConfig.toneMappingMode || "standard"
                },
                getLuminanceCoefficients: function(o, r = this.workingColorSpace) {
                    return o.fromArray(this.spaces[r].luminanceCoefficients)
                },
                define: function(o) {
                    Object.assign(this.spaces, o)
                },
                _getMatrix: function(o, r, s) {
                    return o.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)
                },
                _getDrawingBufferColorSpace: function(o) {
                    return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace
                },
                _getUnpackColorSpace: function(o = this.workingColorSpace) {
                    return this.spaces[o].workingColorSpaceConfig.unpackColorSpace
                },
                fromWorkingColorSpace: function(o, r) {
                    return Er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), i.workingToColorSpace(o, r)
                },
                toWorkingColorSpace: function(o, r) {
                    return Er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), i.colorSpaceToWorking(o, r)
                }
            },
            t = [.64, .33, .3, .6, .15, .06],
            e = [.2126, .7152, .0722],
            n = [.3127, .329];
        return i.define({
            [Ge]: {
                primaries: t,
                whitePoint: n,
                transfer: gs,
                toXYZ: zc,
                fromXYZ: $c,
                luminanceCoefficients: e,
                workingColorSpaceConfig: {
                    unpackColorSpace: Ue
                },
                outputColorSpaceConfig: {
                    drawingBufferColorSpace: Ue
                }
            },
            [Ue]: {
                primaries: t,
                whitePoint: n,
                transfer: fe,
                toXYZ: zc,
                fromXYZ: $c,
                luminanceCoefficients: e,
                outputColorSpaceConfig: {
                    drawingBufferColorSpace: Ue
                }
            }
        }), i
    }
    var jt = ad();

    function _i(i) {
        return i < .04045 ? i * .0773993808 : Math.pow(i * .9478672986 + .0521327014, 2.4)
    }

    function dr(i) {
        return i < .0031308 ? i * 12.92 : 1.055 * Math.pow(i, .41666) - .055
    }
    var er, Ja = class {
            static getDataURL(t, e = "image/png") {
                if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u") return t.src;
                let n;
                if (t instanceof HTMLCanvasElement) n = t;
                else {
                    er === void 0 && (er = wr("canvas")), er.width = t.width, er.height = t.height;
                    let o = er.getContext("2d");
                    t instanceof ImageData ? o.putImageData(t, 0, 0) : o.drawImage(t, 0, 0, t.width, t.height), n = er
                }
                return n.toDataURL(e)
            }
            static sRGBToLinear(t) {
                if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
                    let e = wr("canvas");
                    e.width = t.width, e.height = t.height;
                    let n = e.getContext("2d");
                    n.drawImage(t, 0, 0, t.width, t.height);
                    let o = n.getImageData(0, 0, t.width, t.height),
                        r = o.data;
                    for (let s = 0; s < r.length; s++) r[s] = _i(r[s] / 255) * 255;
                    return n.putImageData(o, 0, 0), e
                } else if (t.data) {
                    let e = t.data.slice(0);
                    for (let n = 0; n < e.length; n++) e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(_i(e[n] / 255) * 255) : e[n] = _i(e[n]);
                    return {
                        data: e,
                        width: t.width,
                        height: t.height
                    }
                } else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t
            }
        },
        pd = 0,
        xr = class {
            constructor(t = null) {
                this.isSource = !0, Object.defineProperty(this, "id", {
                    value: pd++
                }), this.uuid = Mn(), this.data = t, this.dataReady = !0, this.version = 0
            }
            getSize(t) {
                let e = this.data;
                return typeof HTMLVideoElement < "u" && e instanceof HTMLVideoElement ? t.set(e.videoWidth, e.videoHeight, 0) : e instanceof VideoFrame ? t.set(e.displayHeight, e.displayWidth, 0) : e !== null ? t.set(e.width, e.height, e.depth || 0) : t.set(0, 0, 0), t
            }
            set needsUpdate(t) {
                t === !0 && this.version++
            }
            toJSON(t) {
                let e = t === void 0 || typeof t == "string";
                if (!e && t.images[this.uuid] !== void 0) return t.images[this.uuid];
                let n = {
                        uuid: this.uuid,
                        url: ""
                    },
                    o = this.data;
                if (o !== null) {
                    let r;
                    if (Array.isArray(o)) {
                        r = [];
                        for (let s = 0, a = o.length; s < a; s++) o[s].isDataTexture ? r.push(su(o[s].image)) : r.push(su(o[s]))
                    } else r = su(o);
                    n.url = r
                }
                return e || (t.images[this.uuid] = n), n
            }
        };

    function su(i) {
        return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? Ja.getDataURL(i) : i.data ? {
            data: Array.from(i.data),
            width: i.width,
            height: i.height,
            type: i.data.constructor.name
        } : (console.warn("THREE.Texture: Unable to serialize Texture."), {})
    }
    var fd = 0,
        au = new D,
        He = class i extends Kn {
            constructor(t = i.DEFAULT_IMAGE, e = i.DEFAULT_MAPPING, n = Yn, o = Yn, r = We, s = xn, a = Tn, p = Wn, f = i.DEFAULT_ANISOTROPY, u = Ii) {
                super(), this.isTexture = !0, Object.defineProperty(this, "id", {
                    value: fd++
                }), this.uuid = Mn(), this.name = "", this.source = new xr(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = o, this.magFilter = r, this.minFilter = s, this.anisotropy = f, this.format = a, this.internalFormat = null, this.type = p, this.offset = new at(0, 0), this.repeat = new at(1, 1), this.center = new at(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Zt, this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = u, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(t && t.depth && t.depth > 1), this.pmremVersion = 0
            }
            get width() {
                return this.source.getSize(au).x
            }
            get height() {
                return this.source.getSize(au).y
            }
            get depth() {
                return this.source.getSize(au).z
            }
            get image() {
                return this.source.data
            }
            set image(t = null) {
                this.source.data = t
            }
            updateMatrix() {
                this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y)
            }
            addUpdateRange(t, e) {
                this.updateRanges.push({
                    start: t,
                    count: e
                })
            }
            clearUpdateRanges() {
                this.updateRanges.length = 0
            }
            clone() {
                return new this.constructor().copy(this)
            }
            copy(t) {
                return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, this.renderTarget = t.renderTarget, this.isRenderTargetTexture = t.isRenderTargetTexture, this.isArrayTexture = t.isArrayTexture, this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = !0, this
            }
            setValues(t) {
                for (let e in t) {
                    let n = t[e];
                    if (n === void 0) {
                        console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);
                        continue
                    }
                    let o = this[e];
                    if (o === void 0) {
                        console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);
                        continue
                    }
                    o && n && o.isVector2 && n.isVector2 || o && n && o.isVector3 && n.isVector3 || o && n && o.isMatrix3 && n.isMatrix3 ? o.copy(n) : this[e] = n
                }
            }
            toJSON(t) {
                let e = t === void 0 || typeof t == "string";
                if (!e && t.textures[this.uuid] !== void 0) return t.textures[this.uuid];
                let n = {
                    metadata: {
                        version: 4.7,
                        type: "Texture",
                        generator: "Texture.toJSON"
                    },
                    uuid: this.uuid,
                    name: this.name,
                    image: this.source.toJSON(t).uuid,
                    mapping: this.mapping,
                    channel: this.channel,
                    repeat: [this.repeat.x, this.repeat.y],
                    offset: [this.offset.x, this.offset.y],
                    center: [this.center.x, this.center.y],
                    rotation: this.rotation,
                    wrap: [this.wrapS, this.wrapT],
                    format: this.format,
                    internalFormat: this.internalFormat,
                    type: this.type,
                    colorSpace: this.colorSpace,
                    minFilter: this.minFilter,
                    magFilter: this.magFilter,
                    anisotropy: this.anisotropy,
                    flipY: this.flipY,
                    generateMipmaps: this.generateMipmaps,
                    premultiplyAlpha: this.premultiplyAlpha,
                    unpackAlignment: this.unpackAlignment
                };
                return Object.keys(this.userData).length > 0 && (n.userData = this.userData), e || (t.textures[this.uuid] = n), n
            }
            dispose() {
                this.dispatchEvent({
                    type: "dispose"
                })
            }
            transformUv(t) {
                if (this.mapping !== Yu) return t;
                if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1) switch (this.wrapS) {
                    case Jn:
                        t.x = t.x - Math.floor(t.x);
                        break;
                    case Yn:
                        t.x = t.x < 0 ? 0 : 1;
                        break;
                    case gr:
                        Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
                        break
                }
                if (t.y < 0 || t.y > 1) switch (this.wrapT) {
                    case Jn:
                        t.y = t.y - Math.floor(t.y);
                        break;
                    case Yn:
                        t.y = t.y < 0 ? 0 : 1;
                        break;
                    case gr:
                        Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
                        break
                }
                return this.flipY && (t.y = 1 - t.y), t
            }
            set needsUpdate(t) {
                t === !0 && (this.version++, this.source.needsUpdate = !0)
            }
            set needsPMREMUpdate(t) {
                t === !0 && this.pmremVersion++
            }
        };
    He.DEFAULT_IMAGE = null;
    He.DEFAULT_MAPPING = Yu;
    He.DEFAULT_ANISOTROPY = 1;
    var se = class i {
            constructor(t = 0, e = 0, n = 0, o = 1) {
                i.prototype.isVector4 = !0, this.x = t, this.y = e, this.z = n, this.w = o
            }
            get width() {
                return this.z
            }
            set width(t) {
                this.z = t
            }
            get height() {
                return this.w
            }
            set height(t) {
                this.w = t
            }
            set(t, e, n, o) {
                return this.x = t, this.y = e, this.z = n, this.w = o, this
            }
            setScalar(t) {
                return this.x = t, this.y = t, this.z = t, this.w = t, this
            }
            setX(t) {
                return this.x = t, this
            }
            setY(t) {
                return this.y = t, this
            }
            setZ(t) {
                return this.z = t, this
            }
            setW(t) {
                return this.w = t, this
            }
            setComponent(t, e) {
                switch (t) {
                    case 0:
                        this.x = e;
                        break;
                    case 1:
                        this.y = e;
                        break;
                    case 2:
                        this.z = e;
                        break;
                    case 3:
                        this.w = e;
                        break;
                    default:
                        throw new Error("index is out of range: " + t)
                }
                return this
            }
            getComponent(t) {
                switch (t) {
                    case 0:
                        return this.x;
                    case 1:
                        return this.y;
                    case 2:
                        return this.z;
                    case 3:
                        return this.w;
                    default:
                        throw new Error("index is out of range: " + t)
                }
            }
            clone() {
                return new this.constructor(this.x, this.y, this.z, this.w)
            }
            copy(t) {
                return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this
            }
            add(t) {
                return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this
            }
            addScalar(t) {
                return this.x += t, this.y += t, this.z += t, this.w += t, this
            }
            addVectors(t, e) {
                return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this
            }
            addScaledVector(t, e) {
                return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this
            }
            sub(t) {
                return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this
            }
            subScalar(t) {
                return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this
            }
            subVectors(t, e) {
                return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this
            }
            multiply(t) {
                return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this
            }
            multiplyScalar(t) {
                return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this
            }
            applyMatrix4(t) {
                let e = this.x,
                    n = this.y,
                    o = this.z,
                    r = this.w,
                    s = t.elements;
                return this.x = s[0] * e + s[4] * n + s[8] * o + s[12] * r, this.y = s[1] * e + s[5] * n + s[9] * o + s[13] * r, this.z = s[2] * e + s[6] * n + s[10] * o + s[14] * r, this.w = s[3] * e + s[7] * n + s[11] * o + s[15] * r, this
            }
            divide(t) {
                return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this
            }
            divideScalar(t) {
                return this.multiplyScalar(1 / t)
            }
            setAxisAngleFromQuaternion(t) {
                this.w = 2 * Math.acos(t.w);
                let e = Math.sqrt(1 - t.w * t.w);
                return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, this.z = t.z / e), this
            }
            setAxisAngleFromRotationMatrix(t) {
                let e, n, o, r, p = t.elements,
                    f = p[0],
                    u = p[4],
                    l = p[8],
                    c = p[1],
                    h = p[5],
                    y = p[9],
                    g = p[2],
                    d = p[6],
                    m = p[10];
                if (Math.abs(u - c) < .01 && Math.abs(l - g) < .01 && Math.abs(y - d) < .01) {
                    if (Math.abs(u + c) < .1 && Math.abs(l + g) < .1 && Math.abs(y + d) < .1 && Math.abs(f + h + m - 3) < .1) return this.set(1, 0, 0, 0), this;
                    e = Math.PI;
                    let E = (f + 1) / 2,
                        b = (h + 1) / 2,
                        S = (m + 1) / 2,
                        v = (u + c) / 4,
                        L = (l + g) / 4,
                        I = (y + d) / 4;
                    return E > b && E > S ? E < .01 ? (n = 0, o = .707106781, r = .707106781) : (n = Math.sqrt(E), o = v / n, r = L / n) : b > S ? b < .01 ? (n = .707106781, o = 0, r = .707106781) : (o = Math.sqrt(b), n = v / o, r = I / o) : S < .01 ? (n = .707106781, o = .707106781, r = 0) : (r = Math.sqrt(S), n = L / r, o = I / r), this.set(n, o, r, e), this
                }
                let x = Math.sqrt((d - y) * (d - y) + (l - g) * (l - g) + (c - u) * (c - u));
                return Math.abs(x) < .001 && (x = 1), this.x = (d - y) / x, this.y = (l - g) / x, this.z = (c - u) / x, this.w = Math.acos((f + h + m - 1) / 2), this
            }
            setFromMatrixPosition(t) {
                let e = t.elements;
                return this.x = e[12], this.y = e[13], this.z = e[14], this.w = e[15], this
            }
            min(t) {
                return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this
            }
            max(t) {
                return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this
            }
            clamp(t, e) {
                return this.x = Qt(this.x, t.x, e.x), this.y = Qt(this.y, t.y, e.y), this.z = Qt(this.z, t.z, e.z), this.w = Qt(this.w, t.w, e.w), this
            }
            clampScalar(t, e) {
                return this.x = Qt(this.x, t, e), this.y = Qt(this.y, t, e), this.z = Qt(this.z, t, e), this.w = Qt(this.w, t, e), this
            }
            clampLength(t, e) {
                let n = this.length();
                return this.divideScalar(n || 1).multiplyScalar(Qt(n, t, e))
            }
            floor() {
                return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this
            }
            ceil() {
                return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this
            }
            round() {
                return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this
            }
            roundToZero() {
                return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this
            }
            negate() {
                return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this
            }
            dot(t) {
                return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w
            }
            lengthSq() {
                return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w
            }
            length() {
                return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w)
            }
            manhattanLength() {
                return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w)
            }
            normalize() {
                return this.divideScalar(this.length() || 1)
            }
            setLength(t) {
                return this.normalize().multiplyScalar(t)
            }
            lerp(t, e) {
                return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this
            }
            lerpVectors(t, e, n) {
                return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this.w = t.w + (e.w - t.w) * n, this
            }
            equals(t) {
                return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w
            }
            fromArray(t, e = 0) {
                return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this
            }
            toArray(t = [], e = 0) {
                return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t
            }
            fromBufferAttribute(t, e) {
                return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this
            }
            random() {
                return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this
            }*[Symbol.iterator]() {
                yield this.x, yield this.y, yield this.z, yield this.w
            }
        },
        Ka = class extends Kn {
            constructor(t = 1, e = 1, n = {}) {
                super(), n = Object.assign({
                    generateMipmaps: !1,
                    internalFormat: null,
                    minFilter: We,
                    depthBuffer: !0,
                    stencilBuffer: !1,
                    resolveDepthBuffer: !0,
                    resolveStencilBuffer: !0,
                    depthTexture: null,
                    samples: 0,
                    count: 1,
                    depth: 1,
                    multiview: !1
                }, n), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = n.depth, this.scissor = new se(0, 0, t, e), this.scissorTest = !1, this.viewport = new se(0, 0, t, e);
                let o = {
                        width: t,
                        height: e,
                        depth: n.depth
                    },
                    r = new He(o);
                this.textures = [];
                let s = n.count;
                for (let a = 0; a < s; a++) this.textures[a] = r.clone(), this.textures[a].isRenderTargetTexture = !0, this.textures[a].renderTarget = this;
                this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples, this.multiview = n.multiview
            }
            _setTextureOptions(t = {}) {
                let e = {
                    minFilter: We,
                    generateMipmaps: !1,
                    flipY: !1,
                    internalFormat: null
                };
                t.mapping !== void 0 && (e.mapping = t.mapping), t.wrapS !== void 0 && (e.wrapS = t.wrapS), t.wrapT !== void 0 && (e.wrapT = t.wrapT), t.wrapR !== void 0 && (e.wrapR = t.wrapR), t.magFilter !== void 0 && (e.magFilter = t.magFilter), t.minFilter !== void 0 && (e.minFilter = t.minFilter), t.format !== void 0 && (e.format = t.format), t.type !== void 0 && (e.type = t.type), t.anisotropy !== void 0 && (e.anisotropy = t.anisotropy), t.colorSpace !== void 0 && (e.colorSpace = t.colorSpace), t.flipY !== void 0 && (e.flipY = t.flipY), t.generateMipmaps !== void 0 && (e.generateMipmaps = t.generateMipmaps), t.internalFormat !== void 0 && (e.internalFormat = t.internalFormat);
                for (let n = 0; n < this.textures.length; n++) this.textures[n].setValues(e)
            }
            get texture() {
                return this.textures[0]
            }
            set texture(t) {
                this.textures[0] = t
            }
            set depthTexture(t) {
                this._depthTexture !== null && (this._depthTexture.renderTarget = null), t !== null && (t.renderTarget = this), this._depthTexture = t
            }
            get depthTexture() {
                return this._depthTexture
            }
            setSize(t, e, n = 1) {
                if (this.width !== t || this.height !== e || this.depth !== n) {
                    this.width = t, this.height = e, this.depth = n;
                    for (let o = 0, r = this.textures.length; o < r; o++) this.textures[o].image.width = t, this.textures[o].image.height = e, this.textures[o].image.depth = n, this.textures[o].isArrayTexture = this.textures[o].image.depth > 1;
                    this.dispose()
                }
                this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e)
            }
            clone() {
                return new this.constructor().copy(this)
            }
            copy(t) {
                this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.textures.length = 0;
                for (let e = 0, n = t.textures.length; e < n; e++) {
                    this.textures[e] = t.textures[e].clone(), this.textures[e].isRenderTargetTexture = !0, this.textures[e].renderTarget = this;
                    let o = Object.assign({}, t.textures[e].image);
                    this.textures[e].source = new xr(o)
                }
                return this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this
            }
            dispose() {
                this.dispatchEvent({
                    type: "dispose"
                })
            }
        },
        Fe = class extends Ka {
            constructor(t = 1, e = 1, n = {}) {
                super(t, e, n), this.isWebGLRenderTarget = !0
            }
        },
        ws = class extends He {
            constructor(t = null, e = 1, n = 1, o = 1) {
                super(null), this.isDataArrayTexture = !0, this.image = {
                    data: t,
                    width: e,
                    height: n,
                    depth: o
                }, this.magFilter = $e, this.minFilter = $e, this.wrapR = Yn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = new Set
            }
            addLayerUpdate(t) {
                this.layerUpdates.add(t)
            }
            clearLayerUpdates() {
                this.layerUpdates.clear()
            }
        };
    var tp = class extends He {
        constructor(t = null, e = 1, n = 1, o = 1) {
            super(null), this.isData3DTexture = !0, this.image = {
                data: t,
                width: e,
                height: n,
                depth: o
            }, this.magFilter = $e, this.minFilter = $e, this.wrapR = Yn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1
        }
    };
    var wn = class {
            constructor(t = new D(1 / 0, 1 / 0, 1 / 0), e = new D(-1 / 0, -1 / 0, -1 / 0)) {
                this.isBox3 = !0, this.min = t, this.max = e
            }
            set(t, e) {
                return this.min.copy(t), this.max.copy(e), this
            }
            setFromArray(t) {
                this.makeEmpty();
                for (let e = 0, n = t.length; e < n; e += 3) this.expandByPoint(On.fromArray(t, e));
                return this
            }
            setFromBufferAttribute(t) {
                this.makeEmpty();
                for (let e = 0, n = t.count; e < n; e++) this.expandByPoint(On.fromBufferAttribute(t, e));
                return this
            }
            setFromPoints(t) {
                this.makeEmpty();
                for (let e = 0, n = t.length; e < n; e++) this.expandByPoint(t[e]);
                return this
            }
            setFromCenterAndSize(t, e) {
                let n = On.copy(e).multiplyScalar(.5);
                return this.min.copy(t).sub(n), this.max.copy(t).add(n), this
            }
            setFromObject(t, e = !1) {
                return this.makeEmpty(), this.expandByObject(t, e)
            }
            clone() {
                return new this.constructor().copy(this)
            }
            copy(t) {
                return this.min.copy(t.min), this.max.copy(t.max), this
            }
            makeEmpty() {
                return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this
            }
            isEmpty() {
                return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z
            }
            getCenter(t) {
                return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(.5)
            }
            getSize(t) {
                return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min)
            }
            expandByPoint(t) {
                return this.min.min(t), this.max.max(t), this
            }
            expandByVector(t) {
                return this.min.sub(t), this.max.add(t), this
            }
            expandByScalar(t) {
                return this.min.addScalar(-t), this.max.addScalar(t), this
            }
            expandByObject(t, e = !1) {
                t.updateWorldMatrix(!1, !1);
                let n = t.geometry;
                if (n !== void 0) {
                    let r = n.getAttribute("position");
                    if (e === !0 && r !== void 0 && t.isInstancedMesh !== !0)
                        for (let s = 0, a = r.count; s < a; s++) t.isMesh === !0 ? t.getVertexPosition(s, On) : On.fromBufferAttribute(r, s), On.applyMatrix4(t.matrixWorld), this.expandByPoint(On);
                    else t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), xa.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), xa.copy(n.boundingBox)), xa.applyMatrix4(t.matrixWorld), this.union(xa)
                }
                let o = t.children;
                for (let r = 0, s = o.length; r < s; r++) this.expandByObject(o[r], e);
                return this
            }
            containsPoint(t) {
                return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z
            }
            containsBox(t) {
                return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z
            }
            getParameter(t, e) {
                return e.set((t.x - this.min.x) / (this.max.x - this.min.x), (t.y - this.min.y) / (this.max.y - this.min.y), (t.z - this.min.z) / (this.max.z - this.min.z))
            }
            intersectsBox(t) {
                return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z
            }
            intersectsSphere(t) {
                return this.clampPoint(t.center, On), On.distanceToSquared(t.center) <= t.radius * t.radius
            }
            intersectsPlane(t) {
                let e, n;
                return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant
            }
            intersectsTriangle(t) {
                if (this.isEmpty()) return !1;
                this.getCenter(is), Ta.subVectors(this.max, is), nr.subVectors(t.a, is), ir.subVectors(t.b, is), or.subVectors(t.c, is), Hi.subVectors(ir, nr), Fi.subVectors(or, ir), ho.subVectors(nr, or);
                let e = [0, -Hi.z, Hi.y, 0, -Fi.z, Fi.y, 0, -ho.z, ho.y, Hi.z, 0, -Hi.x, Fi.z, 0, -Fi.x, ho.z, 0, -ho.x, -Hi.y, Hi.x, 0, -Fi.y, Fi.x, 0, -ho.y, ho.x, 0];
                return !pu(e, nr, ir, or, Ta) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !pu(e, nr, ir, or, Ta)) ? !1 : (_a.crossVectors(Hi, Fi), e = [_a.x, _a.y, _a.z], pu(e, nr, ir, or, Ta))
            }
            clampPoint(t, e) {
                return e.copy(t).clamp(this.min, this.max)
            }
            distanceToPoint(t) {
                return this.clampPoint(t, On).distanceTo(t)
            }
            getBoundingSphere(t) {
                return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(On).length() * .5), t
            }
            intersect(t) {
                return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this
            }
            union(t) {
                return this.min.min(t.min), this.max.max(t.max), this
            }
            applyMatrix4(t) {
                return this.isEmpty() ? this : (gi[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), gi[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), gi[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), gi[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), gi[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), gi[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), gi[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), gi[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(gi), this)
            }
            translate(t) {
                return this.min.add(t), this.max.add(t), this
            }
            equals(t) {
                return t.min.equals(this.min) && t.max.equals(this.max)
            }
            toJSON() {
                return {
                    min: this.min.toArray(),
                    max: this.max.toArray()
                }
            }
            fromJSON(t) {
                return this.min.fromArray(t.min), this.max.fromArray(t.max), this
            }
        },
        gi = [new D, new D, new D, new D, new D, new D, new D, new D],
        On = new D,
        xa = new wn,
        nr = new D,
        ir = new D,
        or = new D,
        Hi = new D,
        Fi = new D,
        ho = new D,
        is = new D,
        Ta = new D,
        _a = new D,
        mo = new D;

    function pu(i, t, e, n, o) {
        for (let r = 0, s = i.length - 3; r <= s; r += 3) {
            mo.fromArray(i, r);
            let a = o.x * Math.abs(mo.x) + o.y * Math.abs(mo.y) + o.z * Math.abs(mo.z),
                p = t.dot(mo),
                f = e.dot(mo),
                u = n.dot(mo);
            if (Math.max(-Math.max(p, f, u), Math.min(p, f, u)) > a) return !1
        }
        return !0
    }
    var ud = new wn,
        os = new D,
        fu = new D,
        fn = class {
            constructor(t = new D, e = -1) {
                this.isSphere = !0, this.center = t, this.radius = e
            }
            set(t, e) {
                return this.center.copy(t), this.radius = e, this
            }
            setFromPoints(t, e) {
                let n = this.center;
                e !== void 0 ? n.copy(e) : ud.setFromPoints(t).getCenter(n);
                let o = 0;
                for (let r = 0, s = t.length; r < s; r++) o = Math.max(o, n.distanceToSquared(t[r]));
                return this.radius = Math.sqrt(o), this
            }
            copy(t) {
                return this.center.copy(t.center), this.radius = t.radius, this
            }
            isEmpty() {
                return this.radius < 0
            }
            makeEmpty() {
                return this.center.set(0, 0, 0), this.radius = -1, this
            }
            containsPoint(t) {
                return t.distanceToSquared(this.center) <= this.radius * this.radius
            }
            distanceToPoint(t) {
                return t.distanceTo(this.center) - this.radius
            }
            intersectsSphere(t) {
                let e = this.radius + t.radius;
                return t.center.distanceToSquared(this.center) <= e * e
            }
            intersectsBox(t) {
                return t.intersectsSphere(this)
            }
            intersectsPlane(t) {
                return Math.abs(t.distanceToPoint(this.center)) <= this.radius
            }
            clampPoint(t, e) {
                let n = this.center.distanceToSquared(t);
                return e.copy(t), n > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e
            }
            getBoundingBox(t) {
                return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t)
            }
            applyMatrix4(t) {
                return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this
            }
            translate(t) {
                return this.center.add(t), this
            }
            expandByPoint(t) {
                if (this.isEmpty()) return this.center.copy(t), this.radius = 0, this;
                os.subVectors(t, this.center);
                let e = os.lengthSq();
                if (e > this.radius * this.radius) {
                    let n = Math.sqrt(e),
                        o = (n - this.radius) * .5;
                    this.center.addScaledVector(os, o / n), this.radius += o
                }
                return this
            }
            union(t) {
                return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (fu.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(os.copy(t.center).add(fu)), this.expandByPoint(os.copy(t.center).sub(fu))), this)
            }
            equals(t) {
                return t.center.equals(this.center) && t.radius === this.radius
            }
            clone() {
                return new this.constructor().copy(this)
            }
            toJSON() {
                return {
                    radius: this.radius,
                    center: this.center.toArray()
                }
            }
            fromJSON(t) {
                return this.radius = t.radius, this.center.fromArray(t.center), this
            }
        },
        bi = new D,
        uu = new D,
        Aa = new D,
        zi = new D,
        lu = new D,
        Ca = new D,
        cu = new D,
        Ro = class {
            constructor(t = new D, e = new D(0, 0, -1)) {
                this.origin = t, this.direction = e
            }
            set(t, e) {
                return this.origin.copy(t), this.direction.copy(e), this
            }
            copy(t) {
                return this.origin.copy(t.origin), this.direction.copy(t.direction), this
            }
            at(t, e) {
                return e.copy(this.origin).addScaledVector(this.direction, t)
            }
            lookAt(t) {
                return this.direction.copy(t).sub(this.origin).normalize(), this
            }
            recast(t) {
                return this.origin.copy(this.at(t, bi)), this
            }
            closestPointToPoint(t, e) {
                e.subVectors(t, this.origin);
                let n = e.dot(this.direction);
                return n < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, n)
            }
            distanceToPoint(t) {
                return Math.sqrt(this.distanceSqToPoint(t))
            }
            distanceSqToPoint(t) {
                let e = bi.subVectors(t, this.origin).dot(this.direction);
                return e < 0 ? this.origin.distanceToSquared(t) : (bi.copy(this.origin).addScaledVector(this.direction, e), bi.distanceToSquared(t))
            }
            distanceSqToSegment(t, e, n, o) {
                uu.copy(t).add(e).multiplyScalar(.5), Aa.copy(e).sub(t).normalize(), zi.copy(this.origin).sub(uu);
                let r = t.distanceTo(e) * .5,
                    s = -this.direction.dot(Aa),
                    a = zi.dot(this.direction),
                    p = -zi.dot(Aa),
                    f = zi.lengthSq(),
                    u = Math.abs(1 - s * s),
                    l, c, h, y;
                if (u > 0)
                    if (l = s * p - a, c = s * a - p, y = r * u, l >= 0)
                        if (c >= -y)
                            if (c <= y) {
                                let g = 1 / u;
                                l *= g, c *= g, h = l * (l + s * c + 2 * a) + c * (s * l + c + 2 * p) + f
                            } else c = r, l = Math.max(0, -(s * c + a)), h = -l * l + c * (c + 2 * p) + f;
                else c = -r, l = Math.max(0, -(s * c + a)), h = -l * l + c * (c + 2 * p) + f;
                else c <= -y ? (l = Math.max(0, -(-s * r + a)), c = l > 0 ? -r : Math.min(Math.max(-r, -p), r), h = -l * l + c * (c + 2 * p) + f) : c <= y ? (l = 0, c = Math.min(Math.max(-r, -p), r), h = c * (c + 2 * p) + f) : (l = Math.max(0, -(s * r + a)), c = l > 0 ? r : Math.min(Math.max(-r, -p), r), h = -l * l + c * (c + 2 * p) + f);
                else c = s > 0 ? -r : r, l = Math.max(0, -(s * c + a)), h = -l * l + c * (c + 2 * p) + f;
                return n && n.copy(this.origin).addScaledVector(this.direction, l), o && o.copy(uu).addScaledVector(Aa, c), h
            }
            intersectSphere(t, e) {
                bi.subVectors(t.center, this.origin);
                let n = bi.dot(this.direction),
                    o = bi.dot(bi) - n * n,
                    r = t.radius * t.radius;
                if (o > r) return null;
                let s = Math.sqrt(r - o),
                    a = n - s,
                    p = n + s;
                return p < 0 ? null : a < 0 ? this.at(p, e) : this.at(a, e)
            }
            intersectsSphere(t) {
                return t.radius < 0 ? !1 : this.distanceSqToPoint(t.center) <= t.radius * t.radius
            }
            distanceToPlane(t) {
                let e = t.normal.dot(this.direction);
                if (e === 0) return t.distanceToPoint(this.origin) === 0 ? 0 : null;
                let n = -(this.origin.dot(t.normal) + t.constant) / e;
                return n >= 0 ? n : null
            }
            intersectPlane(t, e) {
                let n = this.distanceToPlane(t);
                return n === null ? null : this.at(n, e)
            }
            intersectsPlane(t) {
                let e = t.distanceToPoint(this.origin);
                return e === 0 || t.normal.dot(this.direction) * e < 0
            }
            intersectBox(t, e) {
                let n, o, r, s, a, p, f = 1 / this.direction.x,
                    u = 1 / this.direction.y,
                    l = 1 / this.direction.z,
                    c = this.origin;
                return f >= 0 ? (n = (t.min.x - c.x) * f, o = (t.max.x - c.x) * f) : (n = (t.max.x - c.x) * f, o = (t.min.x - c.x) * f), u >= 0 ? (r = (t.min.y - c.y) * u, s = (t.max.y - c.y) * u) : (r = (t.max.y - c.y) * u, s = (t.min.y - c.y) * u), n > s || r > o || ((r > n || isNaN(n)) && (n = r), (s < o || isNaN(o)) && (o = s), l >= 0 ? (a = (t.min.z - c.z) * l, p = (t.max.z - c.z) * l) : (a = (t.max.z - c.z) * l, p = (t.min.z - c.z) * l), n > p || a > o) || ((a > n || n !== n) && (n = a), (p < o || o !== o) && (o = p), o < 0) ? null : this.at(n >= 0 ? n : o, e)
            }
            intersectsBox(t) {
                return this.intersectBox(t, bi) !== null
            }
            intersectTriangle(t, e, n, o, r) {
                lu.subVectors(e, t), Ca.subVectors(n, t), cu.crossVectors(lu, Ca);
                let s = this.direction.dot(cu),
                    a;
                if (s > 0) {
                    if (o) return null;
                    a = 1
                } else if (s < 0) a = -1, s = -s;
                else return null;
                zi.subVectors(this.origin, t);
                let p = a * this.direction.dot(Ca.crossVectors(zi, Ca));
                if (p < 0) return null;
                let f = a * this.direction.dot(lu.cross(zi));
                if (f < 0 || p + f > s) return null;
                let u = -a * zi.dot(cu);
                return u < 0 ? null : this.at(u / s, r)
            }
            applyMatrix4(t) {
                return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this
            }
            equals(t) {
                return t.origin.equals(this.origin) && t.direction.equals(this.direction)
            }
            clone() {
                return new this.constructor().copy(this)
            }
        },
        kt = class i {
            constructor(t, e, n, o, r, s, a, p, f, u, l, c, h, y, g, d) {
                i.prototype.isMatrix4 = !0, this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], t !== void 0 && this.set(t, e, n, o, r, s, a, p, f, u, l, c, h, y, g, d)
            }
            set(t, e, n, o, r, s, a, p, f, u, l, c, h, y, g, d) {
                let m = this.elements;
                return m[0] = t, m[4] = e, m[8] = n, m[12] = o, m[1] = r, m[5] = s, m[9] = a, m[13] = p, m[2] = f, m[6] = u, m[10] = l, m[14] = c, m[3] = h, m[7] = y, m[11] = g, m[15] = d, this
            }
            identity() {
                return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this
            }
            clone() {
                return new i().fromArray(this.elements)
            }
            copy(t) {
                let e = this.elements,
                    n = t.elements;
                return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], e[9] = n[9], e[10] = n[10], e[11] = n[11], e[12] = n[12], e[13] = n[13], e[14] = n[14], e[15] = n[15], this
            }
            copyPosition(t) {
                let e = this.elements,
                    n = t.elements;
                return e[12] = n[12], e[13] = n[13], e[14] = n[14], this
            }
            setFromMatrix3(t) {
                let e = t.elements;
                return this.set(e[0], e[3], e[6], 0, e[1], e[4], e[7], 0, e[2], e[5], e[8], 0, 0, 0, 0, 1), this
            }
            extractBasis(t, e, n) {
                return t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this
            }
            makeBasis(t, e, n) {
                return this.set(t.x, e.x, n.x, 0, t.y, e.y, n.y, 0, t.z, e.z, n.z, 0, 0, 0, 0, 1), this
            }
            extractRotation(t) {
                let e = this.elements,
                    n = t.elements,
                    o = 1 / rr.setFromMatrixColumn(t, 0).length(),
                    r = 1 / rr.setFromMatrixColumn(t, 1).length(),
                    s = 1 / rr.setFromMatrixColumn(t, 2).length();
                return e[0] = n[0] * o, e[1] = n[1] * o, e[2] = n[2] * o, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * s, e[9] = n[9] * s, e[10] = n[10] * s, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this
            }
            makeRotationFromEuler(t) {
                let e = this.elements,
                    n = t.x,
                    o = t.y,
                    r = t.z,
                    s = Math.cos(n),
                    a = Math.sin(n),
                    p = Math.cos(o),
                    f = Math.sin(o),
                    u = Math.cos(r),
                    l = Math.sin(r);
                if (t.order === "XYZ") {
                    let c = s * u,
                        h = s * l,
                        y = a * u,
                        g = a * l;
                    e[0] = p * u, e[4] = -p * l, e[8] = f, e[1] = h + y * f, e[5] = c - g * f, e[9] = -a * p, e[2] = g - c * f, e[6] = y + h * f, e[10] = s * p
                } else if (t.order === "YXZ") {
                    let c = p * u,
                        h = p * l,
                        y = f * u,
                        g = f * l;
                    e[0] = c + g * a, e[4] = y * a - h, e[8] = s * f, e[1] = s * l, e[5] = s * u, e[9] = -a, e[2] = h * a - y, e[6] = g + c * a, e[10] = s * p
                } else if (t.order === "ZXY") {
                    let c = p * u,
                        h = p * l,
                        y = f * u,
                        g = f * l;
                    e[0] = c - g * a, e[4] = -s * l, e[8] = y + h * a, e[1] = h + y * a, e[5] = s * u, e[9] = g - c * a, e[2] = -s * f, e[6] = a, e[10] = s * p
                } else if (t.order === "ZYX") {
                    let c = s * u,
                        h = s * l,
                        y = a * u,
                        g = a * l;
                    e[0] = p * u, e[4] = y * f - h, e[8] = c * f + g, e[1] = p * l, e[5] = g * f + c, e[9] = h * f - y, e[2] = -f, e[6] = a * p, e[10] = s * p
                } else if (t.order === "YZX") {
                    let c = s * p,
                        h = s * f,
                        y = a * p,
                        g = a * f;
                    e[0] = p * u, e[4] = g - c * l, e[8] = y * l + h, e[1] = l, e[5] = s * u, e[9] = -a * u, e[2] = -f * u, e[6] = h * l + y, e[10] = c - g * l
                } else if (t.order === "XZY") {
                    let c = s * p,
                        h = s * f,
                        y = a * p,
                        g = a * f;
                    e[0] = p * u, e[4] = -l, e[8] = f * u, e[1] = c * l + g, e[5] = s * u, e[9] = h * l - y, e[2] = y * l - h, e[6] = a * u, e[10] = g * l + c
                }
                return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this
            }
            makeRotationFromQuaternion(t) {
                return this.compose(ld, t, cd)
            }
            lookAt(t, e, n) {
                let o = this.elements;
                return gn.subVectors(t, e), gn.lengthSq() === 0 && (gn.z = 1), gn.normalize(), $i.crossVectors(n, gn), $i.lengthSq() === 0 && (Math.abs(n.z) === 1 ? gn.x += 1e-4 : gn.z += 1e-4, gn.normalize(), $i.crossVectors(n, gn)), $i.normalize(), Ra.crossVectors(gn, $i), o[0] = $i.x, o[4] = Ra.x, o[8] = gn.x, o[1] = $i.y, o[5] = Ra.y, o[9] = gn.y, o[2] = $i.z, o[6] = Ra.z, o[10] = gn.z, this
            }
            multiply(t) {
                return this.multiplyMatrices(this, t)
            }
            premultiply(t) {
                return this.multiplyMatrices(t, this)
            }
            multiplyMatrices(t, e) {
                let n = t.elements,
                    o = e.elements,
                    r = this.elements,
                    s = n[0],
                    a = n[4],
                    p = n[8],
                    f = n[12],
                    u = n[1],
                    l = n[5],
                    c = n[9],
                    h = n[13],
                    y = n[2],
                    g = n[6],
                    d = n[10],
                    m = n[14],
                    x = n[3],
                    E = n[7],
                    b = n[11],
                    S = n[15],
                    v = o[0],
                    L = o[4],
                    I = o[8],
                    C = o[12],
                    _ = o[1],
                    V = o[5],
                    O = o[9],
                    H = o[13],
                    W = o[2],
                    Q = o[6],
                    Z = o[10],
                    pt = o[14],
                    $ = o[3],
                    tt = o[7],
                    J = o[11],
                    Rt = o[15];
                return r[0] = s * v + a * _ + p * W + f * $, r[4] = s * L + a * V + p * Q + f * tt, r[8] = s * I + a * O + p * Z + f * J, r[12] = s * C + a * H + p * pt + f * Rt, r[1] = u * v + l * _ + c * W + h * $, r[5] = u * L + l * V + c * Q + h * tt, r[9] = u * I + l * O + c * Z + h * J, r[13] = u * C + l * H + c * pt + h * Rt, r[2] = y * v + g * _ + d * W + m * $, r[6] = y * L + g * V + d * Q + m * tt, r[10] = y * I + g * O + d * Z + m * J, r[14] = y * C + g * H + d * pt + m * Rt, r[3] = x * v + E * _ + b * W + S * $, r[7] = x * L + E * V + b * Q + S * tt, r[11] = x * I + E * O + b * Z + S * J, r[15] = x * C + E * H + b * pt + S * Rt, this
            }
            multiplyScalar(t) {
                let e = this.elements;
                return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this
            }
            determinant() {
                let t = this.elements,
                    e = t[0],
                    n = t[4],
                    o = t[8],
                    r = t[12],
                    s = t[1],
                    a = t[5],
                    p = t[9],
                    f = t[13],
                    u = t[2],
                    l = t[6],
                    c = t[10],
                    h = t[14],
                    y = t[3],
                    g = t[7],
                    d = t[11],
                    m = t[15];
                return y * (+r * p * l - o * f * l - r * a * c + n * f * c + o * a * h - n * p * h) + g * (+e * p * h - e * f * c + r * s * c - o * s * h + o * f * u - r * p * u) + d * (+e * f * l - e * a * h - r * s * l + n * s * h + r * a * u - n * f * u) + m * (-o * a * u - e * p * l + e * a * c + o * s * l - n * s * c + n * p * u)
            }
            transpose() {
                let t = this.elements,
                    e;
                return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this
            }
            setPosition(t, e, n) {
                let o = this.elements;
                return t.isVector3 ? (o[12] = t.x, o[13] = t.y, o[14] = t.z) : (o[12] = t, o[13] = e, o[14] = n), this
            }
            invert() {
                let t = this.elements,
                    e = t[0],
                    n = t[1],
                    o = t[2],
                    r = t[3],
                    s = t[4],
                    a = t[5],
                    p = t[6],
                    f = t[7],
                    u = t[8],
                    l = t[9],
                    c = t[10],
                    h = t[11],
                    y = t[12],
                    g = t[13],
                    d = t[14],
                    m = t[15],
                    x = l * d * f - g * c * f + g * p * h - a * d * h - l * p * m + a * c * m,
                    E = y * c * f - u * d * f - y * p * h + s * d * h + u * p * m - s * c * m,
                    b = u * g * f - y * l * f + y * a * h - s * g * h - u * a * m + s * l * m,
                    S = y * l * p - u * g * p - y * a * c + s * g * c + u * a * d - s * l * d,
                    v = e * x + n * E + o * b + r * S;
                if (v === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
                let L = 1 / v;
                return t[0] = x * L, t[1] = (g * c * r - l * d * r - g * o * h + n * d * h + l * o * m - n * c * m) * L, t[2] = (a * d * r - g * p * r + g * o * f - n * d * f - a * o * m + n * p * m) * L, t[3] = (l * p * r - a * c * r - l * o * f + n * c * f + a * o * h - n * p * h) * L, t[4] = E * L, t[5] = (u * d * r - y * c * r + y * o * h - e * d * h - u * o * m + e * c * m) * L, t[6] = (y * p * r - s * d * r - y * o * f + e * d * f + s * o * m - e * p * m) * L, t[7] = (s * c * r - u * p * r + u * o * f - e * c * f - s * o * h + e * p * h) * L, t[8] = b * L, t[9] = (y * l * r - u * g * r - y * n * h + e * g * h + u * n * m - e * l * m) * L, t[10] = (s * g * r - y * a * r + y * n * f - e * g * f - s * n * m + e * a * m) * L, t[11] = (u * a * r - s * l * r - u * n * f + e * l * f + s * n * h - e * a * h) * L, t[12] = S * L, t[13] = (u * g * o - y * l * o + y * n * c - e * g * c - u * n * d + e * l * d) * L, t[14] = (y * a * o - s * g * o - y * n * p + e * g * p + s * n * d - e * a * d) * L, t[15] = (s * l * o - u * a * o + u * n * p - e * l * p - s * n * c + e * a * c) * L, this
            }
            scale(t) {
                let e = this.elements,
                    n = t.x,
                    o = t.y,
                    r = t.z;
                return e[0] *= n, e[4] *= o, e[8] *= r, e[1] *= n, e[5] *= o, e[9] *= r, e[2] *= n, e[6] *= o, e[10] *= r, e[3] *= n, e[7] *= o, e[11] *= r, this
            }
            getMaxScaleOnAxis() {
                let t = this.elements,
                    e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2],
                    n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6],
                    o = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
                return Math.sqrt(Math.max(e, n, o))
            }
            makeTranslation(t, e, n) {
                return t.isVector3 ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1) : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, n, 0, 0, 0, 1), this
            }
            makeRotationX(t) {
                let e = Math.cos(t),
                    n = Math.sin(t);
                return this.set(1, 0, 0, 0, 0, e, -n, 0, 0, n, e, 0, 0, 0, 0, 1), this
            }
            makeRotationY(t) {
                let e = Math.cos(t),
                    n = Math.sin(t);
                return this.set(e, 0, n, 0, 0, 1, 0, 0, -n, 0, e, 0, 0, 0, 0, 1), this
            }
            makeRotationZ(t) {
                let e = Math.cos(t),
                    n = Math.sin(t);
                return this.set(e, -n, 0, 0, n, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this
            }
            makeRotationAxis(t, e) {
                let n = Math.cos(e),
                    o = Math.sin(e),
                    r = 1 - n,
                    s = t.x,
                    a = t.y,
                    p = t.z,
                    f = r * s,
                    u = r * a;
                return this.set(f * s + n, f * a - o * p, f * p + o * a, 0, f * a + o * p, u * a + n, u * p - o * s, 0, f * p - o * a, u * p + o * s, r * p * p + n, 0, 0, 0, 0, 1), this
            }
            makeScale(t, e, n) {
                return this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this
            }
            makeShear(t, e, n, o, r, s) {
                return this.set(1, n, r, 0, t, 1, s, 0, e, o, 1, 0, 0, 0, 0, 1), this
            }
            compose(t, e, n) {
                let o = this.elements,
                    r = e._x,
                    s = e._y,
                    a = e._z,
                    p = e._w,
                    f = r + r,
                    u = s + s,
                    l = a + a,
                    c = r * f,
                    h = r * u,
                    y = r * l,
                    g = s * u,
                    d = s * l,
                    m = a * l,
                    x = p * f,
                    E = p * u,
                    b = p * l,
                    S = n.x,
                    v = n.y,
                    L = n.z;
                return o[0] = (1 - (g + m)) * S, o[1] = (h + b) * S, o[2] = (y - E) * S, o[3] = 0, o[4] = (h - b) * v, o[5] = (1 - (c + m)) * v, o[6] = (d + x) * v, o[7] = 0, o[8] = (y + E) * L, o[9] = (d - x) * L, o[10] = (1 - (c + g)) * L, o[11] = 0, o[12] = t.x, o[13] = t.y, o[14] = t.z, o[15] = 1, this
            }
            decompose(t, e, n) {
                let o = this.elements,
                    r = rr.set(o[0], o[1], o[2]).length(),
                    s = rr.set(o[4], o[5], o[6]).length(),
                    a = rr.set(o[8], o[9], o[10]).length();
                this.determinant() < 0 && (r = -r), t.x = o[12], t.y = o[13], t.z = o[14], Pn.copy(this);
                let f = 1 / r,
                    u = 1 / s,
                    l = 1 / a;
                return Pn.elements[0] *= f, Pn.elements[1] *= f, Pn.elements[2] *= f, Pn.elements[4] *= u, Pn.elements[5] *= u, Pn.elements[6] *= u, Pn.elements[8] *= l, Pn.elements[9] *= l, Pn.elements[10] *= l, e.setFromRotationMatrix(Pn), n.x = r, n.y = s, n.z = a, this
            }
            makePerspective(t, e, n, o, r, s, a = Hn, p = !1) {
                let f = this.elements,
                    u = 2 * r / (e - t),
                    l = 2 * r / (n - o),
                    c = (e + t) / (e - t),
                    h = (n + o) / (n - o),
                    y, g;
                if (p) y = r / (s - r), g = s * r / (s - r);
                else if (a === Hn) y = -(s + r) / (s - r), g = -2 * s * r / (s - r);
                else if (a === bs) y = -s / (s - r), g = -s * r / (s - r);
                else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
                return f[0] = u, f[4] = 0, f[8] = c, f[12] = 0, f[1] = 0, f[5] = l, f[9] = h, f[13] = 0, f[2] = 0, f[6] = 0, f[10] = y, f[14] = g, f[3] = 0, f[7] = 0, f[11] = -1, f[15] = 0, this
            }
            makeOrthographic(t, e, n, o, r, s, a = Hn, p = !1) {
                let f = this.elements,
                    u = 2 / (e - t),
                    l = 2 / (n - o),
                    c = -(e + t) / (e - t),
                    h = -(n + o) / (n - o),
                    y, g;
                if (p) y = 1 / (s - r), g = s / (s - r);
                else if (a === Hn) y = -2 / (s - r), g = -(s + r) / (s - r);
                else if (a === bs) y = -1 / (s - r), g = -r / (s - r);
                else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
                return f[0] = u, f[4] = 0, f[8] = 0, f[12] = c, f[1] = 0, f[5] = l, f[9] = 0, f[13] = h, f[2] = 0, f[6] = 0, f[10] = y, f[14] = g, f[3] = 0, f[7] = 0, f[11] = 0, f[15] = 1, this
            }
            equals(t) {
                let e = this.elements,
                    n = t.elements;
                for (let o = 0; o < 16; o++)
                    if (e[o] !== n[o]) return !1;
                return !0
            }
            fromArray(t, e = 0) {
                for (let n = 0; n < 16; n++) this.elements[n] = t[n + e];
                return this
            }
            toArray(t = [], e = 0) {
                let n = this.elements;
                return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t[e + 9] = n[9], t[e + 10] = n[10], t[e + 11] = n[11], t[e + 12] = n[12], t[e + 13] = n[13], t[e + 14] = n[14], t[e + 15] = n[15], t
            }
        },
        rr = new D,
        Pn = new kt,
        ld = new D(0, 0, 0),
        cd = new D(1, 1, 1),
        $i = new D,
        Ra = new D,
        gn = new D,
        Wc = new kt,
        Gc = new ze,
        Je = class i {
            constructor(t = 0, e = 0, n = 0, o = i.DEFAULT_ORDER) {
                this.isEuler = !0, this._x = t, this._y = e, this._z = n, this._order = o
            }
            get x() {
                return this._x
            }
            set x(t) {
                this._x = t, this._onChangeCallback()
            }
            get y() {
                return this._y
            }
            set y(t) {
                this._y = t, this._onChangeCallback()
            }
            get z() {
                return this._z
            }
            set z(t) {
                this._z = t, this._onChangeCallback()
            }
            get order() {
                return this._order
            }
            set order(t) {
                this._order = t, this._onChangeCallback()
            }
            set(t, e, n, o = this._order) {
                return this._x = t, this._y = e, this._z = n, this._order = o, this._onChangeCallback(), this
            }
            clone() {
                return new this.constructor(this._x, this._y, this._z, this._order)
            }
            copy(t) {
                return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this
            }
            setFromRotationMatrix(t, e = this._order, n = !0) {
                let o = t.elements,
                    r = o[0],
                    s = o[4],
                    a = o[8],
                    p = o[1],
                    f = o[5],
                    u = o[9],
                    l = o[2],
                    c = o[6],
                    h = o[10];
                switch (e) {
                    case "XYZ":
                        this._y = Math.asin(Qt(a, -1, 1)), Math.abs(a) < .9999999 ? (this._x = Math.atan2(-u, h), this._z = Math.atan2(-s, r)) : (this._x = Math.atan2(c, f), this._z = 0);
                        break;
                    case "YXZ":
                        this._x = Math.asin(-Qt(u, -1, 1)), Math.abs(u) < .9999999 ? (this._y = Math.atan2(a, h), this._z = Math.atan2(p, f)) : (this._y = Math.atan2(-l, r), this._z = 0);
                        break;
                    case "ZXY":
                        this._x = Math.asin(Qt(c, -1, 1)), Math.abs(c) < .9999999 ? (this._y = Math.atan2(-l, h), this._z = Math.atan2(-s, f)) : (this._y = 0, this._z = Math.atan2(p, r));
                        break;
                    case "ZYX":
                        this._y = Math.asin(-Qt(l, -1, 1)), Math.abs(l) < .9999999 ? (this._x = Math.atan2(c, h), this._z = Math.atan2(p, r)) : (this._x = 0, this._z = Math.atan2(-s, f));
                        break;
                    case "YZX":
                        this._z = Math.asin(Qt(p, -1, 1)), Math.abs(p) < .9999999 ? (this._x = Math.atan2(-u, f), this._y = Math.atan2(-l, r)) : (this._x = 0, this._y = Math.atan2(a, h));
                        break;
                    case "XZY":
                        this._z = Math.asin(-Qt(s, -1, 1)), Math.abs(s) < .9999999 ? (this._x = Math.atan2(c, f), this._y = Math.atan2(a, r)) : (this._x = Math.atan2(-u, h), this._y = 0);
                        break;
                    default:
                        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e)
                }
                return this._order = e, n === !0 && this._onChangeCallback(), this
            }
            setFromQuaternion(t, e, n) {
                return Wc.makeRotationFromQuaternion(t), this.setFromRotationMatrix(Wc, e, n)
            }
            setFromVector3(t, e = this._order) {
                return this.set(t.x, t.y, t.z, e)
            }
            reorder(t) {
                return Gc.setFromEuler(this), this.setFromQuaternion(Gc, t)
            }
            equals(t) {
                return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order
            }
            fromArray(t) {
                return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this
            }
            toArray(t = [], e = 0) {
                return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t
            }
            _onChange(t) {
                return this._onChangeCallback = t, this
            }
            _onChangeCallback() {}*[Symbol.iterator]() {
                yield this._x, yield this._y, yield this._z, yield this._order
            }
        };
    Je.DEFAULT_ORDER = "XYZ";
    var Es = class {
            constructor() {
                this.mask = 1
            }
            set(t) {
                this.mask = (1 << t | 0) >>> 0
            }
            enable(t) {
                this.mask |= 1 << t | 0
            }
            enableAll() {
                this.mask = -1
            }
            toggle(t) {
                this.mask ^= 1 << t | 0
            }
            disable(t) {
                this.mask &= ~(1 << t | 0)
            }
            disableAll() {
                this.mask = 0
            }
            test(t) {
                return (this.mask & t.mask) !== 0
            }
            isEnabled(t) {
                return (this.mask & (1 << t | 0)) !== 0
            }
        },
        hd = 0,
        Zc = new D,
        sr = new ze,
        wi = new kt,
        va = new D,
        rs = new D,
        md = new D,
        dd = new ze,
        qc = new D(1, 0, 0),
        Qc = new D(0, 1, 0),
        Xc = new D(0, 0, 1),
        Yc = {
            type: "added"
        },
        yd = {
            type: "removed"
        },
        ar = {
            type: "childadded",
            child: null
        },
        hu = {
            type: "childremoved",
            child: null
        },
        be = class i extends Kn {
            constructor() {
                super(), this.isObject3D = !0, Object.defineProperty(this, "id", {
                    value: hd++
                }), this.uuid = Mn(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = i.DEFAULT_UP.clone();
                let t = new D,
                    e = new Je,
                    n = new ze,
                    o = new D(1, 1, 1);

                function r() {
                    n.setFromEuler(e, !1)
                }

                function s() {
                    e.setFromQuaternion(n, void 0, !1)
                }
                e._onChange(r), n._onChange(s), Object.defineProperties(this, {
                    position: {
                        configurable: !0,
                        enumerable: !0,
                        value: t
                    },
                    rotation: {
                        configurable: !0,
                        enumerable: !0,
                        value: e
                    },
                    quaternion: {
                        configurable: !0,
                        enumerable: !0,
                        value: n
                    },
                    scale: {
                        configurable: !0,
                        enumerable: !0,
                        value: o
                    },
                    modelViewMatrix: {
                        value: new kt
                    },
                    normalMatrix: {
                        value: new Zt
                    }
                }), this.matrix = new kt, this.matrixWorld = new kt, this.matrixAutoUpdate = i.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Es, this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.userData = {}
            }
            onBeforeShadow() {}
            onAfterShadow() {}
            onBeforeRender() {}
            onAfterRender() {}
            applyMatrix4(t) {
                this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale)
            }
            applyQuaternion(t) {
                return this.quaternion.premultiply(t), this
            }
            setRotationFromAxisAngle(t, e) {
                this.quaternion.setFromAxisAngle(t, e)
            }
            setRotationFromEuler(t) {
                this.quaternion.setFromEuler(t, !0)
            }
            setRotationFromMatrix(t) {
                this.quaternion.setFromRotationMatrix(t)
            }
            setRotationFromQuaternion(t) {
                this.quaternion.copy(t)
            }
            rotateOnAxis(t, e) {
                return sr.setFromAxisAngle(t, e), this.quaternion.multiply(sr), this
            }
            rotateOnWorldAxis(t, e) {
                return sr.setFromAxisAngle(t, e), this.quaternion.premultiply(sr), this
            }
            rotateX(t) {
                return this.rotateOnAxis(qc, t)
            }
            rotateY(t) {
                return this.rotateOnAxis(Qc, t)
            }
            rotateZ(t) {
                return this.rotateOnAxis(Xc, t)
            }
            translateOnAxis(t, e) {
                return Zc.copy(t).applyQuaternion(this.quaternion), this.position.add(Zc.multiplyScalar(e)), this
            }
            translateX(t) {
                return this.translateOnAxis(qc, t)
            }
            translateY(t) {
                return this.translateOnAxis(Qc, t)
            }
            translateZ(t) {
                return this.translateOnAxis(Xc, t)
            }
            localToWorld(t) {
                return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld)
            }
            worldToLocal(t) {
                return this.updateWorldMatrix(!0, !1), t.applyMatrix4(wi.copy(this.matrixWorld).invert())
            }
            lookAt(t, e, n) {
                t.isVector3 ? va.copy(t) : va.set(t, e, n);
                let o = this.parent;
                this.updateWorldMatrix(!0, !1), rs.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? wi.lookAt(rs, va, this.up) : wi.lookAt(va, rs, this.up), this.quaternion.setFromRotationMatrix(wi), o && (wi.extractRotation(o.matrixWorld), sr.setFromRotationMatrix(wi), this.quaternion.premultiply(sr.invert()))
            }
            add(t) {
                if (arguments.length > 1) {
                    for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
                    return this
                }
                return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(Yc), ar.child = t, this.dispatchEvent(ar), ar.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this)
            }
            remove(t) {
                if (arguments.length > 1) {
                    for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
                    return this
                }
                let e = this.children.indexOf(t);
                return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(yd), hu.child = t, this.dispatchEvent(hu), hu.child = null), this
            }
            removeFromParent() {
                let t = this.parent;
                return t !== null && t.remove(this), this
            }
            clear() {
                return this.remove(...this.children)
            }
            attach(t) {
                return this.updateWorldMatrix(!0, !1), wi.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), wi.multiply(t.parent.matrixWorld)), t.applyMatrix4(wi), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(Yc), ar.child = t, this.dispatchEvent(ar), ar.child = null, this
            }
            getObjectById(t) {
                return this.getObjectByProperty("id", t)
            }
            getObjectByName(t) {
                return this.getObjectByProperty("name", t)
            }
            getObjectByProperty(t, e) {
                if (this[t] === e) return this;
                for (let n = 0, o = this.children.length; n < o; n++) {
                    let s = this.children[n].getObjectByProperty(t, e);
                    if (s !== void 0) return s
                }
            }
            getObjectsByProperty(t, e, n = []) {
                this[t] === e && n.push(this);
                let o = this.children;
                for (let r = 0, s = o.length; r < s; r++) o[r].getObjectsByProperty(t, e, n);
                return n
            }
            getWorldPosition(t) {
                return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld)
            }
            getWorldQuaternion(t) {
                return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(rs, t, md), t
            }
            getWorldScale(t) {
                return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(rs, dd, t), t
            }
            getWorldDirection(t) {
                this.updateWorldMatrix(!0, !1);
                let e = this.matrixWorld.elements;
                return t.set(e[8], e[9], e[10]).normalize()
            }
            raycast() {}
            traverse(t) {
                t(this);
                let e = this.children;
                for (let n = 0, o = e.length; n < o; n++) e[n].traverse(t)
            }
            traverseVisible(t) {
                if (this.visible === !1) return;
                t(this);
                let e = this.children;
                for (let n = 0, o = e.length; n < o; n++) e[n].traverseVisible(t)
            }
            traverseAncestors(t) {
                let e = this.parent;
                e !== null && (t(e), e.traverseAncestors(t))
            }
            updateMatrix() {
                this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0
            }
            updateMatrixWorld(t) {
                this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, t = !0);
                let e = this.children;
                for (let n = 0, o = e.length; n < o; n++) e[n].updateMatrixWorld(t)
            }
            updateWorldMatrix(t, e) {
                let n = this.parent;
                if (t === !0 && n !== null && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), e === !0) {
                    let o = this.children;
                    for (let r = 0, s = o.length; r < s; r++) o[r].updateWorldMatrix(!1, !0)
                }
            }
            toJSON(t) {
                let e = t === void 0 || typeof t == "string",
                    n = {};
                e && (t = {
                    geometries: {},
                    materials: {},
                    textures: {},
                    images: {},
                    shapes: {},
                    skeletons: {},
                    animations: {},
                    nodes: {}
                }, n.metadata = {
                    version: 4.7,
                    type: "Object",
                    generator: "Object3D.toJSON"
                });
                let o = {};
                o.uuid = this.uuid, o.type = this.type, this.name !== "" && (o.name = this.name), this.castShadow === !0 && (o.castShadow = !0), this.receiveShadow === !0 && (o.receiveShadow = !0), this.visible === !1 && (o.visible = !1), this.frustumCulled === !1 && (o.frustumCulled = !1), this.renderOrder !== 0 && (o.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (o.userData = this.userData), o.layers = this.layers.mask, o.matrix = this.matrix.toArray(), o.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (o.matrixAutoUpdate = !1), this.isInstancedMesh && (o.type = "InstancedMesh", o.count = this.count, o.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (o.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (o.type = "BatchedMesh", o.perObjectFrustumCulled = this.perObjectFrustumCulled, o.sortObjects = this.sortObjects, o.drawRanges = this._drawRanges, o.reservedRanges = this._reservedRanges, o.geometryInfo = this._geometryInfo.map(a => ({
                    ...a,
                    boundingBox: a.boundingBox ? a.boundingBox.toJSON() : void 0,
                    boundingSphere: a.boundingSphere ? a.boundingSphere.toJSON() : void 0
                })), o.instanceInfo = this._instanceInfo.map(a => ({
                    ...a
                })), o.availableInstanceIds = this._availableInstanceIds.slice(), o.availableGeometryIds = this._availableGeometryIds.slice(), o.nextIndexStart = this._nextIndexStart, o.nextVertexStart = this._nextVertexStart, o.geometryCount = this._geometryCount, o.maxInstanceCount = this._maxInstanceCount, o.maxVertexCount = this._maxVertexCount, o.maxIndexCount = this._maxIndexCount, o.geometryInitialized = this._geometryInitialized, o.matricesTexture = this._matricesTexture.toJSON(t), o.indirectTexture = this._indirectTexture.toJSON(t), this._colorsTexture !== null && (o.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (o.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (o.boundingBox = this.boundingBox.toJSON()));

                function r(a, p) {
                    return a[p.uuid] === void 0 && (a[p.uuid] = p.toJSON(t)), p.uuid
                }
                if (this.isScene) this.background && (this.background.isColor ? o.background = this.background.toJSON() : this.background.isTexture && (o.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (o.environment = this.environment.toJSON(t).uuid);
                else if (this.isMesh || this.isLine || this.isPoints) {
                    o.geometry = r(t.geometries, this.geometry);
                    let a = this.geometry.parameters;
                    if (a !== void 0 && a.shapes !== void 0) {
                        let p = a.shapes;
                        if (Array.isArray(p))
                            for (let f = 0, u = p.length; f < u; f++) {
                                let l = p[f];
                                r(t.shapes, l)
                            } else r(t.shapes, p)
                    }
                }
                if (this.isSkinnedMesh && (o.bindMode = this.bindMode, o.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(t.skeletons, this.skeleton), o.skeleton = this.skeleton.uuid)), this.material !== void 0)
                    if (Array.isArray(this.material)) {
                        let a = [];
                        for (let p = 0, f = this.material.length; p < f; p++) a.push(r(t.materials, this.material[p]));
                        o.material = a
                    } else o.material = r(t.materials, this.material);
                if (this.children.length > 0) {
                    o.children = [];
                    for (let a = 0; a < this.children.length; a++) o.children.push(this.children[a].toJSON(t).object)
                }
                if (this.animations.length > 0) {
                    o.animations = [];
                    for (let a = 0; a < this.animations.length; a++) {
                        let p = this.animations[a];
                        o.animations.push(r(t.animations, p))
                    }
                }
                if (e) {
                    let a = s(t.geometries),
                        p = s(t.materials),
                        f = s(t.textures),
                        u = s(t.images),
                        l = s(t.shapes),
                        c = s(t.skeletons),
                        h = s(t.animations),
                        y = s(t.nodes);
                    a.length > 0 && (n.geometries = a), p.length > 0 && (n.materials = p), f.length > 0 && (n.textures = f), u.length > 0 && (n.images = u), l.length > 0 && (n.shapes = l), c.length > 0 && (n.skeletons = c), h.length > 0 && (n.animations = h), y.length > 0 && (n.nodes = y)
                }
                return n.object = o, n;

                function s(a) {
                    let p = [];
                    for (let f in a) {
                        let u = a[f];
                        delete u.metadata, p.push(u)
                    }
                    return p
                }
            }
            clone(t) {
                return new this.constructor().copy(this, t)
            }
            copy(t, e = !0) {
                if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), e === !0)
                    for (let n = 0; n < t.children.length; n++) {
                        let o = t.children[n];
                        this.add(o.clone())
                    }
                return this
            }
        };
    be.DEFAULT_UP = new D(0, 1, 0);
    be.DEFAULT_MATRIX_AUTO_UPDATE = !0;
    be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
    var Bn = new D,
        Ei = new D,
        mu = new D,
        xi = new D,
        pr = new D,
        fr = new D,
        jc = new D,
        du = new D,
        yu = new D,
        gu = new D,
        bu = new se,
        wu = new se,
        Eu = new se,
        Zi = class i {
            constructor(t = new D, e = new D, n = new D) {
                this.a = t, this.b = e, this.c = n
            }
            static getNormal(t, e, n, o) {
                o.subVectors(n, e), Bn.subVectors(t, e), o.cross(Bn);
                let r = o.lengthSq();
                return r > 0 ? o.multiplyScalar(1 / Math.sqrt(r)) : o.set(0, 0, 0)
            }
            static getBarycoord(t, e, n, o, r) {
                Bn.subVectors(o, e), Ei.subVectors(n, e), mu.subVectors(t, e);
                let s = Bn.dot(Bn),
                    a = Bn.dot(Ei),
                    p = Bn.dot(mu),
                    f = Ei.dot(Ei),
                    u = Ei.dot(mu),
                    l = s * f - a * a;
                if (l === 0) return r.set(0, 0, 0), null;
                let c = 1 / l,
                    h = (f * p - a * u) * c,
                    y = (s * u - a * p) * c;
                return r.set(1 - h - y, y, h)
            }
            static containsPoint(t, e, n, o) {
                return this.getBarycoord(t, e, n, o, xi) === null ? !1 : xi.x >= 0 && xi.y >= 0 && xi.x + xi.y <= 1
            }
            static getInterpolation(t, e, n, o, r, s, a, p) {
                return this.getBarycoord(t, e, n, o, xi) === null ? (p.x = 0, p.y = 0, "z" in p && (p.z = 0), "w" in p && (p.w = 0), null) : (p.setScalar(0), p.addScaledVector(r, xi.x), p.addScaledVector(s, xi.y), p.addScaledVector(a, xi.z), p)
            }
            static getInterpolatedAttribute(t, e, n, o, r, s) {
                return bu.setScalar(0), wu.setScalar(0), Eu.setScalar(0), bu.fromBufferAttribute(t, e), wu.fromBufferAttribute(t, n), Eu.fromBufferAttribute(t, o), s.setScalar(0), s.addScaledVector(bu, r.x), s.addScaledVector(wu, r.y), s.addScaledVector(Eu, r.z), s
            }
            static isFrontFacing(t, e, n, o) {
                return Bn.subVectors(n, e), Ei.subVectors(t, e), Bn.cross(Ei).dot(o) < 0
            }
            set(t, e, n) {
                return this.a.copy(t), this.b.copy(e), this.c.copy(n), this
            }
            setFromPointsAndIndices(t, e, n, o) {
                return this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[o]), this
            }
            setFromAttributeAndIndices(t, e, n, o) {
                return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, n), this.c.fromBufferAttribute(t, o), this
            }
            clone() {
                return new this.constructor().copy(this)
            }
            copy(t) {
                return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this
            }
            getArea() {
                return Bn.subVectors(this.c, this.b), Ei.subVectors(this.a, this.b), Bn.cross(Ei).length() * .5
            }
            getMidpoint(t) {
                return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3)
            }
            getNormal(t) {
                return i.getNormal(this.a, this.b, this.c, t)
            }
            getPlane(t) {
                return t.setFromCoplanarPoints(this.a, this.b, this.c)
            }
            getBarycoord(t, e) {
                return i.getBarycoord(t, this.a, this.b, this.c, e)
            }
            getInterpolation(t, e, n, o, r) {
                return i.getInterpolation(t, this.a, this.b, this.c, e, n, o, r)
            }
            containsPoint(t) {
                return i.containsPoint(t, this.a, this.b, this.c)
            }
            isFrontFacing(t) {
                return i.isFrontFacing(this.a, this.b, this.c, t)
            }
            intersectsBox(t) {
                return t.intersectsTriangle(this)
            }
            closestPointToPoint(t, e) {
                let n = this.a,
                    o = this.b,
                    r = this.c,
                    s, a;
                pr.subVectors(o, n), fr.subVectors(r, n), du.subVectors(t, n);
                let p = pr.dot(du),
                    f = fr.dot(du);
                if (p <= 0 && f <= 0) return e.copy(n);
                yu.subVectors(t, o);
                let u = pr.dot(yu),
                    l = fr.dot(yu);
                if (u >= 0 && l <= u) return e.copy(o);
                let c = p * l - u * f;
                if (c <= 0 && p >= 0 && u <= 0) return s = p / (p - u), e.copy(n).addScaledVector(pr, s);
                gu.subVectors(t, r);
                let h = pr.dot(gu),
                    y = fr.dot(gu);
                if (y >= 0 && h <= y) return e.copy(r);
                let g = h * f - p * y;
                if (g <= 0 && f >= 0 && y <= 0) return a = f / (f - y), e.copy(n).addScaledVector(fr, a);
                let d = u * y - h * l;
                if (d <= 0 && l - u >= 0 && h - y >= 0) return jc.subVectors(r, o), a = (l - u) / (l - u + (h - y)), e.copy(o).addScaledVector(jc, a);
                let m = 1 / (d + g + c);
                return s = g * m, a = c * m, e.copy(n).addScaledVector(pr, s).addScaledVector(fr, a)
            }
            equals(t) {
                return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c)
            }
        },
        f2 = {
            aliceblue: 15792383,
            antiquewhite: 16444375,
            aqua: 65535,
            aquamarine: 8388564,
            azure: 15794175,
            beige: 16119260,
            bisque: 16770244,
            black: 0,
            blanchedalmond: 16772045,
            blue: 255,
            blueviolet: 9055202,
            brown: 10824234,
            burlywood: 14596231,
            cadetblue: 6266528,
            chartreuse: 8388352,
            chocolate: 13789470,
            coral: 16744272,
            cornflowerblue: 6591981,
            cornsilk: 16775388,
            crimson: 14423100,
            cyan: 65535,
            darkblue: 139,
            darkcyan: 35723,
            darkgoldenrod: 12092939,
            darkgray: 11119017,
            darkgreen: 25600,
            darkgrey: 11119017,
            darkkhaki: 12433259,
            darkmagenta: 9109643,
            darkolivegreen: 5597999,
            darkorange: 16747520,
            darkorchid: 10040012,
            darkred: 9109504,
            darksalmon: 15308410,
            darkseagreen: 9419919,
            darkslateblue: 4734347,
            darkslategray: 3100495,
            darkslategrey: 3100495,
            darkturquoise: 52945,
            darkviolet: 9699539,
            deeppink: 16716947,
            deepskyblue: 49151,
            dimgray: 6908265,
            dimgrey: 6908265,
            dodgerblue: 2003199,
            firebrick: 11674146,
            floralwhite: 16775920,
            forestgreen: 2263842,
            fuchsia: 16711935,
            gainsboro: 14474460,
            ghostwhite: 16316671,
            gold: 16766720,
            goldenrod: 14329120,
            gray: 8421504,
            green: 32768,
            greenyellow: 11403055,
            grey: 8421504,
            honeydew: 15794160,
            hotpink: 16738740,
            indianred: 13458524,
            indigo: 4915330,
            ivory: 16777200,
            khaki: 15787660,
            lavender: 15132410,
            lavenderblush: 16773365,
            lawngreen: 8190976,
            lemonchiffon: 16775885,
            lightblue: 11393254,
            lightcoral: 15761536,
            lightcyan: 14745599,
            lightgoldenrodyellow: 16448210,
            lightgray: 13882323,
            lightgreen: 9498256,
            lightgrey: 13882323,
            lightpink: 16758465,
            lightsalmon: 16752762,
            lightseagreen: 2142890,
            lightskyblue: 8900346,
            lightslategray: 7833753,
            lightslategrey: 7833753,
            lightsteelblue: 11584734,
            lightyellow: 16777184,
            lime: 65280,
            limegreen: 3329330,
            linen: 16445670,
            magenta: 16711935,
            maroon: 8388608,
            mediumaquamarine: 6737322,
            mediumblue: 205,
            mediumorchid: 12211667,
            mediumpurple: 9662683,
            mediumseagreen: 3978097,
            mediumslateblue: 8087790,
            mediumspringgreen: 64154,
            mediumturquoise: 4772300,
            mediumvioletred: 13047173,
            midnightblue: 1644912,
            mintcream: 16121850,
            mistyrose: 16770273,
            moccasin: 16770229,
            navajowhite: 16768685,
            navy: 128,
            oldlace: 16643558,
            olive: 8421376,
            olivedrab: 7048739,
            orange: 16753920,
            orangered: 16729344,
            orchid: 14315734,
            palegoldenrod: 15657130,
            palegreen: 10025880,
            paleturquoise: 11529966,
            palevioletred: 14381203,
            papayawhip: 16773077,
            peachpuff: 16767673,
            peru: 13468991,
            pink: 16761035,
            plum: 14524637,
            powderblue: 11591910,
            purple: 8388736,
            rebeccapurple: 6697881,
            red: 16711680,
            rosybrown: 12357519,
            royalblue: 4286945,
            saddlebrown: 9127187,
            salmon: 16416882,
            sandybrown: 16032864,
            seagreen: 3050327,
            seashell: 16774638,
            sienna: 10506797,
            silver: 12632256,
            skyblue: 8900331,
            slateblue: 6970061,
            slategray: 7372944,
            slategrey: 7372944,
            snow: 16775930,
            springgreen: 65407,
            steelblue: 4620980,
            tan: 13808780,
            teal: 32896,
            thistle: 14204888,
            tomato: 16737095,
            turquoise: 4251856,
            violet: 15631086,
            wheat: 16113331,
            white: 16777215,
            whitesmoke: 16119285,
            yellow: 16776960,
            yellowgreen: 10145074
        },
        Wi = {
            h: 0,
            s: 0,
            l: 0
        },
        La = {
            h: 0,
            s: 0,
            l: 0
        };

    function xu(i, t, e) {
        return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? i + (t - i) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? i + (t - i) * 6 * (2 / 3 - e) : i
    }
    var yt = class {
            constructor(t, e, n) {
                return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, n)
            }
            set(t, e, n) {
                if (e === void 0 && n === void 0) {
                    let o = t;
                    o && o.isColor ? this.copy(o) : typeof o == "number" ? this.setHex(o) : typeof o == "string" && this.setStyle(o)
                } else this.setRGB(t, e, n);
                return this
            }
            setScalar(t) {
                return this.r = t, this.g = t, this.b = t, this
            }
            setHex(t, e = Ue) {
                return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, jt.colorSpaceToWorking(this, e), this
            }
            setRGB(t, e, n, o = jt.workingColorSpace) {
                return this.r = t, this.g = e, this.b = n, jt.colorSpaceToWorking(this, o), this
            }
            setHSL(t, e, n, o = jt.workingColorSpace) {
                if (t = pl(t, 1), e = Qt(e, 0, 1), n = Qt(n, 0, 1), e === 0) this.r = this.g = this.b = n;
                else {
                    let r = n <= .5 ? n * (1 + e) : n + e - n * e,
                        s = 2 * n - r;
                    this.r = xu(s, r, t + 1 / 3), this.g = xu(s, r, t), this.b = xu(s, r, t - 1 / 3)
                }
                return jt.colorSpaceToWorking(this, o), this
            }
            setStyle(t, e = Ue) {
                function n(r) {
                    r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.")
                }
                let o;
                if (o = /^(\w+)\(([^\)]*)\)/.exec(t)) {
                    let r, s = o[1],
                        a = o[2];
                    switch (s) {
                        case "rgb":
                        case "rgba":
                            if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n(r[4]), this.setRGB(Math.min(255, parseInt(r[1], 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, e);
                            if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n(r[4]), this.setRGB(Math.min(100, parseInt(r[1], 10)) / 100, Math.min(100, parseInt(r[2], 10)) / 100, Math.min(100, parseInt(r[3], 10)) / 100, e);
                            break;
                        case "hsl":
                        case "hsla":
                            if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n(r[4]), this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, e);
                            break;
                        default:
                            console.warn("THREE.Color: Unknown color model " + t)
                    }
                } else if (o = /^\#([A-Fa-f\d]+)$/.exec(t)) {
                    let r = o[1],
                        s = r.length;
                    if (s === 3) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, e);
                    if (s === 6) return this.setHex(parseInt(r, 16), e);
                    console.warn("THREE.Color: Invalid hex color " + t)
                } else if (t && t.length > 0) return this.setColorName(t, e);
                return this
            }
            setColorName(t, e = Ue) {
                let n = f2[t.toLowerCase()];
                return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this
            }
            clone() {
                return new this.constructor(this.r, this.g, this.b)
            }
            copy(t) {
                return this.r = t.r, this.g = t.g, this.b = t.b, this
            }
            copySRGBToLinear(t) {
                return this.r = _i(t.r), this.g = _i(t.g), this.b = _i(t.b), this
            }
            copyLinearToSRGB(t) {
                return this.r = dr(t.r), this.g = dr(t.g), this.b = dr(t.b), this
            }
            convertSRGBToLinear() {
                return this.copySRGBToLinear(this), this
            }
            convertLinearToSRGB() {
                return this.copyLinearToSRGB(this), this
            }
            getHex(t = Ue) {
                return jt.workingToColorSpace(je.copy(this), t), Math.round(Qt(je.r * 255, 0, 255)) * 65536 + Math.round(Qt(je.g * 255, 0, 255)) * 256 + Math.round(Qt(je.b * 255, 0, 255))
            }
            getHexString(t = Ue) {
                return ("000000" + this.getHex(t).toString(16)).slice(-6)
            }
            getHSL(t, e = jt.workingColorSpace) {
                jt.workingToColorSpace(je.copy(this), e);
                let n = je.r,
                    o = je.g,
                    r = je.b,
                    s = Math.max(n, o, r),
                    a = Math.min(n, o, r),
                    p, f, u = (a + s) / 2;
                if (a === s) p = 0, f = 0;
                else {
                    let l = s - a;
                    switch (f = u <= .5 ? l / (s + a) : l / (2 - s - a), s) {
                        case n:
                            p = (o - r) / l + (o < r ? 6 : 0);
                            break;
                        case o:
                            p = (r - n) / l + 2;
                            break;
                        case r:
                            p = (n - o) / l + 4;
                            break
                    }
                    p /= 6
                }
                return t.h = p, t.s = f, t.l = u, t
            }
            getRGB(t, e = jt.workingColorSpace) {
                return jt.workingToColorSpace(je.copy(this), e), t.r = je.r, t.g = je.g, t.b = je.b, t
            }
            getStyle(t = Ue) {
                jt.workingToColorSpace(je.copy(this), t);
                let e = je.r,
                    n = je.g,
                    o = je.b;
                return t !== Ue ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})` : `rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(o*255)})`
            }
            offsetHSL(t, e, n) {
                return this.getHSL(Wi), this.setHSL(Wi.h + t, Wi.s + e, Wi.l + n)
            }
            add(t) {
                return this.r += t.r, this.g += t.g, this.b += t.b, this
            }
            addColors(t, e) {
                return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this
            }
            addScalar(t) {
                return this.r += t, this.g += t, this.b += t, this
            }
            sub(t) {
                return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this
            }
            multiply(t) {
                return this.r *= t.r, this.g *= t.g, this.b *= t.b, this
            }
            multiplyScalar(t) {
                return this.r *= t, this.g *= t, this.b *= t, this
            }
            lerp(t, e) {
                return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this
            }
            lerpColors(t, e, n) {
                return this.r = t.r + (e.r - t.r) * n, this.g = t.g + (e.g - t.g) * n, this.b = t.b + (e.b - t.b) * n, this
            }
            lerpHSL(t, e) {
                this.getHSL(Wi), t.getHSL(La);
                let n = hs(Wi.h, La.h, e),
                    o = hs(Wi.s, La.s, e),
                    r = hs(Wi.l, La.l, e);
                return this.setHSL(n, o, r), this
            }
            setFromVector3(t) {
                return this.r = t.x, this.g = t.y, this.b = t.z, this
            }
            applyMatrix3(t) {
                let e = this.r,
                    n = this.g,
                    o = this.b,
                    r = t.elements;
                return this.r = r[0] * e + r[3] * n + r[6] * o, this.g = r[1] * e + r[4] * n + r[7] * o, this.b = r[2] * e + r[5] * n + r[8] * o, this
            }
            equals(t) {
                return t.r === this.r && t.g === this.g && t.b === this.b
            }
            fromArray(t, e = 0) {
                return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this
            }
            toArray(t = [], e = 0) {
                return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t
            }
            fromBufferAttribute(t, e) {
                return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this
            }
            toJSON() {
                return this.getHex()
            }*[Symbol.iterator]() {
                yield this.r, yield this.g, yield this.b
            }
        },
        je = new yt;
    yt.NAMES = f2;
    var gd = 0,
        un = class extends Kn {
            constructor() {
                super(), this.isMaterial = !0, Object.defineProperty(this, "id", {
                    value: gd++
                }), this.uuid = Mn(), this.name = "", this.type = "Material", this.blending = xo, this.side = Fn, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = Xa, this.blendDst = Ya, this.blendEquation = qi, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new yt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = To, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = Uu, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = bo, this.stencilZFail = bo, this.stencilZPass = bo, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0
            }
            get alphaTest() {
                return this._alphaTest
            }
            set alphaTest(t) {
                this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t
            }
            onBeforeRender() {}
            onBeforeCompile() {}
            customProgramCacheKey() {
                return this.onBeforeCompile.toString()
            }
            setValues(t) {
                if (t !== void 0)
                    for (let e in t) {
                        let n = t[e];
                        if (n === void 0) {
                            console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);
                            continue
                        }
                        let o = this[e];
                        if (o === void 0) {
                            console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
                            continue
                        }
                        o && o.isColor ? o.set(n) : o && o.isVector3 && n && n.isVector3 ? o.copy(n) : this[e] = n
                    }
            }
            toJSON(t) {
                let e = t === void 0 || typeof t == "string";
                e && (t = {
                    textures: {},
                    images: {}
                });
                let n = {
                    metadata: {
                        version: 4.7,
                        type: "Material",
                        generator: "Material.toJSON"
                    }
                };
                n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(t).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(t).uuid), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(t).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(t).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(t).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(t).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(t).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(t).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(t).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(t).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(t).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(t).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(t).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(t).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== xo && (n.blending = this.blending), this.side !== Fn && (n.side = this.side), this.vertexColors === !0 && (n.vertexColors = !0), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === !0 && (n.transparent = !0), this.blendSrc !== Xa && (n.blendSrc = this.blendSrc), this.blendDst !== Ya && (n.blendDst = this.blendDst), this.blendEquation !== qi && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== To && (n.depthFunc = this.depthFunc), this.depthTest === !1 && (n.depthTest = this.depthTest), this.depthWrite === !1 && (n.depthWrite = this.depthWrite), this.colorWrite === !1 && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== Uu && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== bo && (n.stencilFail = this.stencilFail), this.stencilZFail !== bo && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== bo && (n.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === !0 && (n.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === !0 && (n.dithering = !0), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === !0 && (n.alphaHash = !0), this.alphaToCoverage === !0 && (n.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0), this.forceSinglePass === !0 && (n.forceSinglePass = !0), this.wireframe === !0 && (n.wireframe = !0), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (n.flatShading = !0), this.visible === !1 && (n.visible = !1), this.toneMapped === !1 && (n.toneMapped = !1), this.fog === !1 && (n.fog = !1), Object.keys(this.userData).length > 0 && (n.userData = this.userData);

                function o(r) {
                    let s = [];
                    for (let a in r) {
                        let p = r[a];
                        delete p.metadata, s.push(p)
                    }
                    return s
                }
                if (e) {
                    let r = o(t.textures),
                        s = o(t.images);
                    r.length > 0 && (n.textures = r), s.length > 0 && (n.images = s)
                }
                return n
            }
            clone() {
                return new this.constructor().copy(this)
            }
            copy(t) {
                this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent, this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha, this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc, this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc, this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail, this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite;
                let e = t.clippingPlanes,
                    n = null;
                if (e !== null) {
                    let o = e.length;
                    n = new Array(o);
                    for (let r = 0; r !== o; ++r) n[r] = e[r].clone()
                }
                return this.clippingPlanes = n, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide, this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor, this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage, this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.visible = t.visible, this.toneMapped = t.toneMapped, this.userData = JSON.parse(JSON.stringify(t.userData)), this
            }
            dispose() {
                this.dispatchEvent({
                    type: "dispose"
                })
            }
            set needsUpdate(t) {
                t === !0 && this.version++
            }
        },
        Ae = class extends un {
            constructor(t) {
                super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new yt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Je, this.combine = Xu, this.reflectivity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t)
            }
            copy(t) {
                return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this
            }
        };
    var Ie = new D,
        Sa = new at,
        bd = 0,
        le = class {
            constructor(t, e, n = !1) {
                if (Array.isArray(t)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
                this.isBufferAttribute = !0, Object.defineProperty(this, "id", {
                    value: bd++
                }), this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = n, this.usage = ja, this.updateRanges = [], this.gpuType = Dn, this.version = 0
            }
            onUploadCallback() {}
            set needsUpdate(t) {
                t === !0 && this.version++
            }
            setUsage(t) {
                return this.usage = t, this
            }
            addUpdateRange(t, e) {
                this.updateRanges.push({
                    start: t,
                    count: e
                })
            }
            clearUpdateRanges() {
                this.updateRanges.length = 0
            }
            copy(t) {
                return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, this
            }
            copyAt(t, e, n) {
                t *= this.itemSize, n *= e.itemSize;
                for (let o = 0, r = this.itemSize; o < r; o++) this.array[t + o] = e.array[n + o];
                return this
            }
            copyArray(t) {
                return this.array.set(t), this
            }
            applyMatrix3(t) {
                if (this.itemSize === 2)
                    for (let e = 0, n = this.count; e < n; e++) Sa.fromBufferAttribute(this, e), Sa.applyMatrix3(t), this.setXY(e, Sa.x, Sa.y);
                else if (this.itemSize === 3)
                    for (let e = 0, n = this.count; e < n; e++) Ie.fromBufferAttribute(this, e), Ie.applyMatrix3(t), this.setXYZ(e, Ie.x, Ie.y, Ie.z);
                return this
            }
            applyMatrix4(t) {
                for (let e = 0, n = this.count; e < n; e++) Ie.fromBufferAttribute(this, e), Ie.applyMatrix4(t), this.setXYZ(e, Ie.x, Ie.y, Ie.z);
                return this
            }
            applyNormalMatrix(t) {
                for (let e = 0, n = this.count; e < n; e++) Ie.fromBufferAttribute(this, e), Ie.applyNormalMatrix(t), this.setXYZ(e, Ie.x, Ie.y, Ie.z);
                return this
            }
            transformDirection(t) {
                for (let e = 0, n = this.count; e < n; e++) Ie.fromBufferAttribute(this, e), Ie.transformDirection(t), this.setXYZ(e, Ie.x, Ie.y, Ie.z);
                return this
            }
            set(t, e = 0) {
                return this.array.set(t, e), this
            }
            getComponent(t, e) {
                let n = this.array[t * this.itemSize + e];
                return this.normalized && (n = kn(n, this.array)), n
            }
            setComponent(t, e, n) {
                return this.normalized && (n = he(n, this.array)), this.array[t * this.itemSize + e] = n, this
            }
            getX(t) {
                let e = this.array[t * this.itemSize];
                return this.normalized && (e = kn(e, this.array)), e
            }
            setX(t, e) {
                return this.normalized && (e = he(e, this.array)), this.array[t * this.itemSize] = e, this
            }
            getY(t) {
                let e = this.array[t * this.itemSize + 1];
                return this.normalized && (e = kn(e, this.array)), e
            }
            setY(t, e) {
                return this.normalized && (e = he(e, this.array)), this.array[t * this.itemSize + 1] = e, this
            }
            getZ(t) {
                let e = this.array[t * this.itemSize + 2];
                return this.normalized && (e = kn(e, this.array)), e
            }
            setZ(t, e) {
                return this.normalized && (e = he(e, this.array)), this.array[t * this.itemSize + 2] = e, this
            }
            getW(t) {
                let e = this.array[t * this.itemSize + 3];
                return this.normalized && (e = kn(e, this.array)), e
            }
            setW(t, e) {
                return this.normalized && (e = he(e, this.array)), this.array[t * this.itemSize + 3] = e, this
            }
            setXY(t, e, n) {
                return t *= this.itemSize, this.normalized && (e = he(e, this.array), n = he(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this
            }
            setXYZ(t, e, n, o) {
                return t *= this.itemSize, this.normalized && (e = he(e, this.array), n = he(n, this.array), o = he(o, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = o, this
            }
            setXYZW(t, e, n, o, r) {
                return t *= this.itemSize, this.normalized && (e = he(e, this.array), n = he(n, this.array), o = he(o, this.array), r = he(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = o, this.array[t + 3] = r, this
            }
            onUpload(t) {
                return this.onUploadCallback = t, this
            }
            clone() {
                return new this.constructor(this.array, this.itemSize).copy(this)
            }
            toJSON() {
                let t = {
                    itemSize: this.itemSize,
                    type: this.array.constructor.name,
                    array: Array.from(this.array),
                    normalized: this.normalized
                };
                return this.name !== "" && (t.name = this.name), this.usage !== ja && (t.usage = this.usage), t
            }
        };
    var xs = class extends le {
        constructor(t, e, n) {
            super(new Uint16Array(t), e, n)
        }
    };
    var Ts = class extends le {
        constructor(t, e, n) {
            super(new Uint32Array(t), e, n)
        }
    };
    var Jt = class extends le {
            constructor(t, e, n) {
                super(new Float32Array(t), e, n)
            }
        },
        wd = 0,
        Sn = new kt,
        Tu = new be,
        ur = new D,
        bn = new wn,
        ss = new wn,
        ke = new D,
        xe = class i extends Kn {
            constructor() {
                super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", {
                    value: wd++
                }), this.uuid = Mn(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = {
                    start: 0,
                    count: 1 / 0
                }, this.userData = {}
            }
            getIndex() {
                return this.index
            }
            setIndex(t) {
                return Array.isArray(t) ? this.index = new(ul(t) ? Ts : xs)(t, 1) : this.index = t, this
            }
            setIndirect(t) {
                return this.indirect = t, this
            }
            getIndirect() {
                return this.indirect
            }
            getAttribute(t) {
                return this.attributes[t]
            }
            setAttribute(t, e) {
                return this.attributes[t] = e, this
            }
            deleteAttribute(t) {
                return delete this.attributes[t], this
            }
            hasAttribute(t) {
                return this.attributes[t] !== void 0
            }
            addGroup(t, e, n = 0) {
                this.groups.push({
                    start: t,
                    count: e,
                    materialIndex: n
                })
            }
            clearGroups() {
                this.groups = []
            }
            setDrawRange(t, e) {
                this.drawRange.start = t, this.drawRange.count = e
            }
            applyMatrix4(t) {
                let e = this.attributes.position;
                e !== void 0 && (e.applyMatrix4(t), e.needsUpdate = !0);
                let n = this.attributes.normal;
                if (n !== void 0) {
                    let r = new Zt().getNormalMatrix(t);
                    n.applyNormalMatrix(r), n.needsUpdate = !0
                }
                let o = this.attributes.tangent;
                return o !== void 0 && (o.transformDirection(t), o.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this
            }
            applyQuaternion(t) {
                return Sn.makeRotationFromQuaternion(t), this.applyMatrix4(Sn), this
            }
            rotateX(t) {
                return Sn.makeRotationX(t), this.applyMatrix4(Sn), this
            }
            rotateY(t) {
                return Sn.makeRotationY(t), this.applyMatrix4(Sn), this
            }
            rotateZ(t) {
                return Sn.makeRotationZ(t), this.applyMatrix4(Sn), this
            }
            translate(t, e, n) {
                return Sn.makeTranslation(t, e, n), this.applyMatrix4(Sn), this
            }
            scale(t, e, n) {
                return Sn.makeScale(t, e, n), this.applyMatrix4(Sn), this
            }
            lookAt(t) {
                return Tu.lookAt(t), Tu.updateMatrix(), this.applyMatrix4(Tu.matrix), this
            }
            center() {
                return this.computeBoundingBox(), this.boundingBox.getCenter(ur).negate(), this.translate(ur.x, ur.y, ur.z), this
            }
            setFromPoints(t) {
                let e = this.getAttribute("position");
                if (e === void 0) {
                    let n = [];
                    for (let o = 0, r = t.length; o < r; o++) {
                        let s = t[o];
                        n.push(s.x, s.y, s.z || 0)
                    }
                    this.setAttribute("position", new Jt(n, 3))
                } else {
                    let n = Math.min(t.length, e.count);
                    for (let o = 0; o < n; o++) {
                        let r = t[o];
                        e.setXYZ(o, r.x, r.y, r.z || 0)
                    }
                    t.length > e.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e.needsUpdate = !0
                }
                return this
            }
            computeBoundingBox() {
                this.boundingBox === null && (this.boundingBox = new wn);
                let t = this.attributes.position,
                    e = this.morphAttributes.position;
                if (t && t.isGLBufferAttribute) {
                    console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new D(-1 / 0, -1 / 0, -1 / 0), new D(1 / 0, 1 / 0, 1 / 0));
                    return
                }
                if (t !== void 0) {
                    if (this.boundingBox.setFromBufferAttribute(t), e)
                        for (let n = 0, o = e.length; n < o; n++) {
                            let r = e[n];
                            bn.setFromBufferAttribute(r), this.morphTargetsRelative ? (ke.addVectors(this.boundingBox.min, bn.min), this.boundingBox.expandByPoint(ke), ke.addVectors(this.boundingBox.max, bn.max), this.boundingBox.expandByPoint(ke)) : (this.boundingBox.expandByPoint(bn.min), this.boundingBox.expandByPoint(bn.max))
                        }
                } else this.boundingBox.makeEmpty();
                (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this)
            }
            computeBoundingSphere() {
                this.boundingSphere === null && (this.boundingSphere = new fn);
                let t = this.attributes.position,
                    e = this.morphAttributes.position;
                if (t && t.isGLBufferAttribute) {
                    console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new D, 1 / 0);
                    return
                }
                if (t) {
                    let n = this.boundingSphere.center;
                    if (bn.setFromBufferAttribute(t), e)
                        for (let r = 0, s = e.length; r < s; r++) {
                            let a = e[r];
                            ss.setFromBufferAttribute(a), this.morphTargetsRelative ? (ke.addVectors(bn.min, ss.min), bn.expandByPoint(ke), ke.addVectors(bn.max, ss.max), bn.expandByPoint(ke)) : (bn.expandByPoint(ss.min), bn.expandByPoint(ss.max))
                        }
                    bn.getCenter(n);
                    let o = 0;
                    for (let r = 0, s = t.count; r < s; r++) ke.fromBufferAttribute(t, r), o = Math.max(o, n.distanceToSquared(ke));
                    if (e)
                        for (let r = 0, s = e.length; r < s; r++) {
                            let a = e[r],
                                p = this.morphTargetsRelative;
                            for (let f = 0, u = a.count; f < u; f++) ke.fromBufferAttribute(a, f), p && (ur.fromBufferAttribute(t, f), ke.add(ur)), o = Math.max(o, n.distanceToSquared(ke))
                        }
                    this.boundingSphere.radius = Math.sqrt(o), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this)
                }
            }
            computeTangents() {
                let t = this.index,
                    e = this.attributes;
                if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
                    console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
                    return
                }
                let n = e.position,
                    o = e.normal,
                    r = e.uv;
                this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new le(new Float32Array(4 * n.count), 4));
                let s = this.getAttribute("tangent"),
                    a = [],
                    p = [];
                for (let I = 0; I < n.count; I++) a[I] = new D, p[I] = new D;
                let f = new D,
                    u = new D,
                    l = new D,
                    c = new at,
                    h = new at,
                    y = new at,
                    g = new D,
                    d = new D;

                function m(I, C, _) {
                    f.fromBufferAttribute(n, I), u.fromBufferAttribute(n, C), l.fromBufferAttribute(n, _), c.fromBufferAttribute(r, I), h.fromBufferAttribute(r, C), y.fromBufferAttribute(r, _), u.sub(f), l.sub(f), h.sub(c), y.sub(c);
                    let V = 1 / (h.x * y.y - y.x * h.y);
                    isFinite(V) && (g.copy(u).multiplyScalar(y.y).addScaledVector(l, -h.y).multiplyScalar(V), d.copy(l).multiplyScalar(h.x).addScaledVector(u, -y.x).multiplyScalar(V), a[I].add(g), a[C].add(g), a[_].add(g), p[I].add(d), p[C].add(d), p[_].add(d))
                }
                let x = this.groups;
                x.length === 0 && (x = [{
                    start: 0,
                    count: t.count
                }]);
                for (let I = 0, C = x.length; I < C; ++I) {
                    let _ = x[I],
                        V = _.start,
                        O = _.count;
                    for (let H = V, W = V + O; H < W; H += 3) m(t.getX(H + 0), t.getX(H + 1), t.getX(H + 2))
                }
                let E = new D,
                    b = new D,
                    S = new D,
                    v = new D;

                function L(I) {
                    S.fromBufferAttribute(o, I), v.copy(S);
                    let C = a[I];
                    E.copy(C), E.sub(S.multiplyScalar(S.dot(C))).normalize(), b.crossVectors(v, C);
                    let V = b.dot(p[I]) < 0 ? -1 : 1;
                    s.setXYZW(I, E.x, E.y, E.z, V)
                }
                for (let I = 0, C = x.length; I < C; ++I) {
                    let _ = x[I],
                        V = _.start,
                        O = _.count;
                    for (let H = V, W = V + O; H < W; H += 3) L(t.getX(H + 0)), L(t.getX(H + 1)), L(t.getX(H + 2))
                }
            }
            computeVertexNormals() {
                let t = this.index,
                    e = this.getAttribute("position");
                if (e !== void 0) {
                    let n = this.getAttribute("normal");
                    if (n === void 0) n = new le(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
                    else
                        for (let c = 0, h = n.count; c < h; c++) n.setXYZ(c, 0, 0, 0);
                    let o = new D,
                        r = new D,
                        s = new D,
                        a = new D,
                        p = new D,
                        f = new D,
                        u = new D,
                        l = new D;
                    if (t)
                        for (let c = 0, h = t.count; c < h; c += 3) {
                            let y = t.getX(c + 0),
                                g = t.getX(c + 1),
                                d = t.getX(c + 2);
                            o.fromBufferAttribute(e, y), r.fromBufferAttribute(e, g), s.fromBufferAttribute(e, d), u.subVectors(s, r), l.subVectors(o, r), u.cross(l), a.fromBufferAttribute(n, y), p.fromBufferAttribute(n, g), f.fromBufferAttribute(n, d), a.add(u), p.add(u), f.add(u), n.setXYZ(y, a.x, a.y, a.z), n.setXYZ(g, p.x, p.y, p.z), n.setXYZ(d, f.x, f.y, f.z)
                        } else
                            for (let c = 0, h = e.count; c < h; c += 3) o.fromBufferAttribute(e, c + 0), r.fromBufferAttribute(e, c + 1), s.fromBufferAttribute(e, c + 2), u.subVectors(s, r), l.subVectors(o, r), u.cross(l), n.setXYZ(c + 0, u.x, u.y, u.z), n.setXYZ(c + 1, u.x, u.y, u.z), n.setXYZ(c + 2, u.x, u.y, u.z);
                    this.normalizeNormals(), n.needsUpdate = !0
                }
            }
            normalizeNormals() {
                let t = this.attributes.normal;
                for (let e = 0, n = t.count; e < n; e++) ke.fromBufferAttribute(t, e), ke.normalize(), t.setXYZ(e, ke.x, ke.y, ke.z)
            }
            toNonIndexed() {
                function t(a, p) {
                    let f = a.array,
                        u = a.itemSize,
                        l = a.normalized,
                        c = new f.constructor(p.length * u),
                        h = 0,
                        y = 0;
                    for (let g = 0, d = p.length; g < d; g++) {
                        a.isInterleavedBufferAttribute ? h = p[g] * a.data.stride + a.offset : h = p[g] * u;
                        for (let m = 0; m < u; m++) c[y++] = f[h++]
                    }
                    return new le(c, u, l)
                }
                if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
                let e = new i,
                    n = this.index.array,
                    o = this.attributes;
                for (let a in o) {
                    let p = o[a],
                        f = t(p, n);
                    e.setAttribute(a, f)
                }
                let r = this.morphAttributes;
                for (let a in r) {
                    let p = [],
                        f = r[a];
                    for (let u = 0, l = f.length; u < l; u++) {
                        let c = f[u],
                            h = t(c, n);
                        p.push(h)
                    }
                    e.morphAttributes[a] = p
                }
                e.morphTargetsRelative = this.morphTargetsRelative;
                let s = this.groups;
                for (let a = 0, p = s.length; a < p; a++) {
                    let f = s[a];
                    e.addGroup(f.start, f.count, f.materialIndex)
                }
                return e
            }
            toJSON() {
                let t = {
                    metadata: {
                        version: 4.7,
                        type: "BufferGeometry",
                        generator: "BufferGeometry.toJSON"
                    }
                };
                if (t.uuid = this.uuid, t.type = this.type, this.name !== "" && (t.name = this.name), Object.keys(this.userData).length > 0 && (t.userData = this.userData), this.parameters !== void 0) {
                    let p = this.parameters;
                    for (let f in p) p[f] !== void 0 && (t[f] = p[f]);
                    return t
                }
                t.data = {
                    attributes: {}
                };
                let e = this.index;
                e !== null && (t.data.index = {
                    type: e.array.constructor.name,
                    array: Array.prototype.slice.call(e.array)
                });
                let n = this.attributes;
                for (let p in n) {
                    let f = n[p];
                    t.data.attributes[p] = f.toJSON(t.data)
                }
                let o = {},
                    r = !1;
                for (let p in this.morphAttributes) {
                    let f = this.morphAttributes[p],
                        u = [];
                    for (let l = 0, c = f.length; l < c; l++) {
                        let h = f[l];
                        u.push(h.toJSON(t.data))
                    }
                    u.length > 0 && (o[p] = u, r = !0)
                }
                r && (t.data.morphAttributes = o, t.data.morphTargetsRelative = this.morphTargetsRelative);
                let s = this.groups;
                s.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(s)));
                let a = this.boundingSphere;
                return a !== null && (t.data.boundingSphere = a.toJSON()), t
            }
            clone() {
                return new this.constructor().copy(this)
            }
            copy(t) {
                this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
                let e = {};
                this.name = t.name;
                let n = t.index;
                n !== null && this.setIndex(n.clone());
                let o = t.attributes;
                for (let f in o) {
                    let u = o[f];
                    this.setAttribute(f, u.clone(e))
                }
                let r = t.morphAttributes;
                for (let f in r) {
                    let u = [],
                        l = r[f];
                    for (let c = 0, h = l.length; c < h; c++) u.push(l[c].clone(e));
                    this.morphAttributes[f] = u
                }
                this.morphTargetsRelative = t.morphTargetsRelative;
                let s = t.groups;
                for (let f = 0, u = s.length; f < u; f++) {
                    let l = s[f];
                    this.addGroup(l.start, l.count, l.materialIndex)
                }
                let a = t.boundingBox;
                a !== null && (this.boundingBox = a.clone());
                let p = t.boundingSphere;
                return p !== null && (this.boundingSphere = p.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this
            }
            dispose() {
                this.dispatchEvent({
                    type: "dispose"
                })
            }
        },
        Jc = new kt,
        yo = new Ro,
        Ma = new fn,
        Kc = new D,
        Da = new D,
        Ia = new D,
        Va = new D,
        _u = new D,
        Na = new D,
        th = new D,
        Ua = new D,
        $t = class extends be {
            constructor(t = new xe, e = new Ae) {
                super(), this.isMesh = !0, this.type = "Mesh", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets()
            }
            copy(t, e) {
                return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this
            }
            updateMorphTargets() {
                let e = this.geometry.morphAttributes,
                    n = Object.keys(e);
                if (n.length > 0) {
                    let o = e[n[0]];
                    if (o !== void 0) {
                        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
                        for (let r = 0, s = o.length; r < s; r++) {
                            let a = o[r].name || String(r);
                            this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r
                        }
                    }
                }
            }
            getVertexPosition(t, e) {
                let n = this.geometry,
                    o = n.attributes.position,
                    r = n.morphAttributes.position,
                    s = n.morphTargetsRelative;
                e.fromBufferAttribute(o, t);
                let a = this.morphTargetInfluences;
                if (r && a) {
                    Na.set(0, 0, 0);
                    for (let p = 0, f = r.length; p < f; p++) {
                        let u = a[p],
                            l = r[p];
                        u !== 0 && (_u.fromBufferAttribute(l, t), s ? Na.addScaledVector(_u, u) : Na.addScaledVector(_u.sub(e), u))
                    }
                    e.add(Na)
                }
                return e
            }
            raycast(t, e) {
                let n = this.geometry,
                    o = this.material,
                    r = this.matrixWorld;
                o !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), Ma.copy(n.boundingSphere), Ma.applyMatrix4(r), yo.copy(t.ray).recast(t.near), !(Ma.containsPoint(yo.origin) === !1 && (yo.intersectSphere(Ma, Kc) === null || yo.origin.distanceToSquared(Kc) > (t.far - t.near) ** 2)) && (Jc.copy(r).invert(), yo.copy(t.ray).applyMatrix4(Jc), !(n.boundingBox !== null && yo.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, yo)))
            }
            _computeIntersections(t, e, n) {
                let o, r = this.geometry,
                    s = this.material,
                    a = r.index,
                    p = r.attributes.position,
                    f = r.attributes.uv,
                    u = r.attributes.uv1,
                    l = r.attributes.normal,
                    c = r.groups,
                    h = r.drawRange;
                if (a !== null)
                    if (Array.isArray(s))
                        for (let y = 0, g = c.length; y < g; y++) {
                            let d = c[y],
                                m = s[d.materialIndex],
                                x = Math.max(d.start, h.start),
                                E = Math.min(a.count, Math.min(d.start + d.count, h.start + h.count));
                            for (let b = x, S = E; b < S; b += 3) {
                                let v = a.getX(b),
                                    L = a.getX(b + 1),
                                    I = a.getX(b + 2);
                                o = Oa(this, m, t, n, f, u, l, v, L, I), o && (o.faceIndex = Math.floor(b / 3), o.face.materialIndex = d.materialIndex, e.push(o))
                            }
                        } else {
                            let y = Math.max(0, h.start),
                                g = Math.min(a.count, h.start + h.count);
                            for (let d = y, m = g; d < m; d += 3) {
                                let x = a.getX(d),
                                    E = a.getX(d + 1),
                                    b = a.getX(d + 2);
                                o = Oa(this, s, t, n, f, u, l, x, E, b), o && (o.faceIndex = Math.floor(d / 3), e.push(o))
                            }
                        } else if (p !== void 0)
                            if (Array.isArray(s))
                                for (let y = 0, g = c.length; y < g; y++) {
                                    let d = c[y],
                                        m = s[d.materialIndex],
                                        x = Math.max(d.start, h.start),
                                        E = Math.min(p.count, Math.min(d.start + d.count, h.start + h.count));
                                    for (let b = x, S = E; b < S; b += 3) {
                                        let v = b,
                                            L = b + 1,
                                            I = b + 2;
                                        o = Oa(this, m, t, n, f, u, l, v, L, I), o && (o.faceIndex = Math.floor(b / 3), o.face.materialIndex = d.materialIndex, e.push(o))
                                    }
                                } else {
                                    let y = Math.max(0, h.start),
                                        g = Math.min(p.count, h.start + h.count);
                                    for (let d = y, m = g; d < m; d += 3) {
                                        let x = d,
                                            E = d + 1,
                                            b = d + 2;
                                        o = Oa(this, s, t, n, f, u, l, x, E, b), o && (o.faceIndex = Math.floor(d / 3), e.push(o))
                                    }
                                }
            }
        };

    function Ed(i, t, e, n, o, r, s, a) {
        let p;
        if (t.side === on ? p = n.intersectTriangle(s, r, o, !0, a) : p = n.intersectTriangle(o, r, s, t.side === Fn, a), p === null) return null;
        Ua.copy(a), Ua.applyMatrix4(i.matrixWorld);
        let f = e.ray.origin.distanceTo(Ua);
        return f < e.near || f > e.far ? null : {
            distance: f,
            point: Ua.clone(),
            object: i
        }
    }

    function Oa(i, t, e, n, o, r, s, a, p, f) {
        i.getVertexPosition(a, Da), i.getVertexPosition(p, Ia), i.getVertexPosition(f, Va);
        let u = Ed(i, t, e, n, Da, Ia, Va, th);
        if (u) {
            let l = new D;
            Zi.getBarycoord(th, Da, Ia, Va, l), o && (u.uv = Zi.getInterpolatedAttribute(o, a, p, f, l, new at)), r && (u.uv1 = Zi.getInterpolatedAttribute(r, a, p, f, l, new at)), s && (u.normal = Zi.getInterpolatedAttribute(s, a, p, f, l, new D), u.normal.dot(n.direction) > 0 && u.normal.multiplyScalar(-1));
            let c = {
                a,
                b: p,
                c: f,
                normal: new D,
                materialIndex: 0
            };
            Zi.getNormal(Da, Ia, Va, c.normal), u.face = c, u.barycoord = l
        }
        return u
    }
    var Ai = class i extends xe {
        constructor(t = 1, e = 1, n = 1, o = 1, r = 1, s = 1) {
            super(), this.type = "BoxGeometry", this.parameters = {
                width: t,
                height: e,
                depth: n,
                widthSegments: o,
                heightSegments: r,
                depthSegments: s
            };
            let a = this;
            o = Math.floor(o), r = Math.floor(r), s = Math.floor(s);
            let p = [],
                f = [],
                u = [],
                l = [],
                c = 0,
                h = 0;
            y("z", "y", "x", -1, -1, n, e, t, s, r, 0), y("z", "y", "x", 1, -1, n, e, -t, s, r, 1), y("x", "z", "y", 1, 1, t, n, e, o, s, 2), y("x", "z", "y", 1, -1, t, n, -e, o, s, 3), y("x", "y", "z", 1, -1, t, e, n, o, r, 4), y("x", "y", "z", -1, -1, t, e, -n, o, r, 5), this.setIndex(p), this.setAttribute("position", new Jt(f, 3)), this.setAttribute("normal", new Jt(u, 3)), this.setAttribute("uv", new Jt(l, 2));

            function y(g, d, m, x, E, b, S, v, L, I, C) {
                let _ = b / L,
                    V = S / I,
                    O = b / 2,
                    H = S / 2,
                    W = v / 2,
                    Q = L + 1,
                    Z = I + 1,
                    pt = 0,
                    $ = 0,
                    tt = new D;
                for (let J = 0; J < Z; J++) {
                    let Rt = J * V - H;
                    for (let Gt = 0; Gt < Q; Gt++) {
                        let pe = Gt * _ - O;
                        tt[g] = pe * x, tt[d] = Rt * E, tt[m] = W, f.push(tt.x, tt.y, tt.z), tt[g] = 0, tt[d] = 0, tt[m] = v > 0 ? 1 : -1, u.push(tt.x, tt.y, tt.z), l.push(Gt / L), l.push(1 - J / I), pt += 1
                    }
                }
                for (let J = 0; J < I; J++)
                    for (let Rt = 0; Rt < L; Rt++) {
                        let Gt = c + Rt + Q * J,
                            pe = c + Rt + Q * (J + 1),
                            me = c + (Rt + 1) + Q * (J + 1),
                            ie = c + (Rt + 1) + Q * J;
                        p.push(Gt, pe, ie), p.push(pe, me, ie), $ += 6
                    }
                a.addGroup(h, $, C), h += $, c += pt
            }
        }
        copy(t) {
            return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
        }
        static fromJSON(t) {
            return new i(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments)
        }
    };

    function Bo(i) {
        let t = {};
        for (let e in i) {
            t[e] = {};
            for (let n in i[e]) {
                let o = i[e][n];
                o && (o.isColor || o.isMatrix3 || o.isMatrix4 || o.isVector2 || o.isVector3 || o.isVector4 || o.isTexture || o.isQuaternion) ? o.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[e][n] = null) : t[e][n] = o.clone() : Array.isArray(o) ? t[e][n] = o.slice() : t[e][n] = o
            }
        }
        return t
    }

    function Ke(i) {
        let t = {};
        for (let e = 0; e < i.length; e++) {
            let n = Bo(i[e]);
            for (let o in n) t[o] = n[o]
        }
        return t
    }

    function xd(i) {
        let t = [];
        for (let e = 0; e < i.length; e++) t.push(i[e].clone());
        return t
    }

    function ll(i) {
        let t = i.getRenderTarget();
        return t === null ? i.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : jt.workingColorSpace
    }
    var Vi = {
            clone: Bo,
            merge: Ke
        },
        Td = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,
        _d = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,
        we = class extends un {
            constructor(t) {
                super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Td, this.fragmentShader = _d, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
                    clipCullDistance: !1,
                    multiDraw: !1
                }, this.defaultAttributeValues = {
                    color: [1, 1, 1],
                    uv: [0, 0],
                    uv1: [0, 0]
                }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, t !== void 0 && this.setValues(t)
            }
            copy(t) {
                return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = Bo(t.uniforms), this.uniformsGroups = xd(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this
            }
            toJSON(t) {
                let e = super.toJSON(t);
                e.glslVersion = this.glslVersion, e.uniforms = {};
                for (let o in this.uniforms) {
                    let s = this.uniforms[o].value;
                    s && s.isTexture ? e.uniforms[o] = {
                        type: "t",
                        value: s.toJSON(t).uuid
                    } : s && s.isColor ? e.uniforms[o] = {
                        type: "c",
                        value: s.getHex()
                    } : s && s.isVector2 ? e.uniforms[o] = {
                        type: "v2",
                        value: s.toArray()
                    } : s && s.isVector3 ? e.uniforms[o] = {
                        type: "v3",
                        value: s.toArray()
                    } : s && s.isVector4 ? e.uniforms[o] = {
                        type: "v4",
                        value: s.toArray()
                    } : s && s.isMatrix3 ? e.uniforms[o] = {
                        type: "m3",
                        value: s.toArray()
                    } : s && s.isMatrix4 ? e.uniforms[o] = {
                        type: "m4",
                        value: s.toArray()
                    } : e.uniforms[o] = {
                        value: s
                    }
                }
                Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
                let n = {};
                for (let o in this.extensions) this.extensions[o] === !0 && (n[o] = !0);
                return Object.keys(n).length > 0 && (e.extensions = n), e
            }
        },
        _s = class extends be {
            constructor() {
                super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new kt, this.projectionMatrix = new kt, this.projectionMatrixInverse = new kt, this.coordinateSystem = Hn, this._reversedDepth = !1
            }
            get reversedDepth() {
                return this._reversedDepth
            }
            copy(t, e) {
                return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse), this.coordinateSystem = t.coordinateSystem, this
            }
            getWorldDirection(t) {
                return super.getWorldDirection(t).negate()
            }
            updateMatrixWorld(t) {
                super.updateMatrixWorld(t), this.matrixWorldInverse.copy(this.matrixWorld).invert()
            }
            updateWorldMatrix(t, e) {
                super.updateWorldMatrix(t, e), this.matrixWorldInverse.copy(this.matrixWorld).invert()
            }
            clone() {
                return new this.constructor().copy(this)
            }
        },
        Gi = new D,
        eh = new at,
        nh = new at,
        Ve = class extends _s {
            constructor(t = 50, e = 1, n = .1, o = 2e3) {
                super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = n, this.far = o, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix()
            }
            copy(t, e) {
                return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect, this.view = t.view === null ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this
            }
            setFocalLength(t) {
                let e = .5 * this.getFilmHeight() / t;
                this.fov = Co * 2 * Math.atan(e), this.updateProjectionMatrix()
            }
            getFocalLength() {
                let t = Math.tan(cs * .5 * this.fov);
                return .5 * this.getFilmHeight() / t
            }
            getEffectiveFOV() {
                return Co * 2 * Math.atan(Math.tan(cs * .5 * this.fov) / this.zoom)
            }
            getFilmWidth() {
                return this.filmGauge * Math.min(this.aspect, 1)
            }
            getFilmHeight() {
                return this.filmGauge / Math.max(this.aspect, 1)
            }
            getViewBounds(t, e, n) {
                Gi.set(-1, -1, .5).applyMatrix4(this.projectionMatrixInverse), e.set(Gi.x, Gi.y).multiplyScalar(-t / Gi.z), Gi.set(1, 1, .5).applyMatrix4(this.projectionMatrixInverse), n.set(Gi.x, Gi.y).multiplyScalar(-t / Gi.z)
            }
            getViewSize(t, e) {
                return this.getViewBounds(t, eh, nh), e.subVectors(nh, eh)
            }
            setViewOffset(t, e, n, o, r, s) {
                this.aspect = t / e, this.view === null && (this.view = {
                    enabled: !0,
                    fullWidth: 1,
                    fullHeight: 1,
                    offsetX: 0,
                    offsetY: 0,
                    width: 1,
                    height: 1
                }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = o, this.view.width = r, this.view.height = s, this.updateProjectionMatrix()
            }
            clearViewOffset() {
                this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix()
            }
            updateProjectionMatrix() {
                let t = this.near,
                    e = t * Math.tan(cs * .5 * this.fov) / this.zoom,
                    n = 2 * e,
                    o = this.aspect * n,
                    r = -.5 * o,
                    s = this.view;
                if (this.view !== null && this.view.enabled) {
                    let p = s.fullWidth,
                        f = s.fullHeight;
                    r += s.offsetX * o / p, e -= s.offsetY * n / f, o *= s.width / p, n *= s.height / f
                }
                let a = this.filmOffset;
                a !== 0 && (r += t * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + o, e, e - n, t, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert()
            }
            toJSON(t) {
                let e = super.toJSON(t);
                return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e
            }
        },
        lr = -90,
        cr = 1,
        ep = class extends be {
            constructor(t, e, n) {
                super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
                let o = new Ve(lr, cr, t, e);
                o.layers = this.layers, this.add(o);
                let r = new Ve(lr, cr, t, e);
                r.layers = this.layers, this.add(r);
                let s = new Ve(lr, cr, t, e);
                s.layers = this.layers, this.add(s);
                let a = new Ve(lr, cr, t, e);
                a.layers = this.layers, this.add(a);
                let p = new Ve(lr, cr, t, e);
                p.layers = this.layers, this.add(p);
                let f = new Ve(lr, cr, t, e);
                f.layers = this.layers, this.add(f)
            }
            updateCoordinateSystem() {
                let t = this.coordinateSystem,
                    e = this.children.concat(),
                    [n, o, r, s, a, p] = e;
                for (let f of e) this.remove(f);
                if (t === Hn) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), o.up.set(0, 1, 0), o.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), s.up.set(0, 0, 1), s.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), p.up.set(0, 1, 0), p.lookAt(0, 0, -1);
                else if (t === bs) n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), o.up.set(0, -1, 0), o.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), s.up.set(0, 0, -1), s.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), p.up.set(0, -1, 0), p.lookAt(0, 0, -1);
                else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
                for (let f of e) this.add(f), f.updateMatrixWorld()
            }
            update(t, e) {
                this.parent === null && this.updateMatrixWorld();
                let {
                    renderTarget: n,
                    activeMipmapLevel: o
                } = this;
                this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
                let [r, s, a, p, f, u] = this.children, l = t.getRenderTarget(), c = t.getActiveCubeFace(), h = t.getActiveMipmapLevel(), y = t.xr.enabled;
                t.xr.enabled = !1;
                let g = n.texture.generateMipmaps;
                n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0, o), t.render(e, r), t.setRenderTarget(n, 1, o), t.render(e, s), t.setRenderTarget(n, 2, o), t.render(e, a), t.setRenderTarget(n, 3, o), t.render(e, p), t.setRenderTarget(n, 4, o), t.render(e, f), n.texture.generateMipmaps = g, t.setRenderTarget(n, 5, o), t.render(e, u), t.setRenderTarget(l, c, h), t.xr.enabled = y, n.texture.needsPMREMUpdate = !0
            }
        },
        As = class extends He {
            constructor(t = [], e = Uo, n, o, r, s, a, p, f, u) {
                super(t, e, n, o, r, s, a, p, f, u), this.isCubeTexture = !0, this.flipY = !1
            }
            get images() {
                return this.image
            }
            set images(t) {
                this.image = t
            }
        },
        np = class extends Fe {
            constructor(t = 1, e = {}) {
                super(t, t, e), this.isWebGLCubeRenderTarget = !0;
                let n = {
                        width: t,
                        height: t,
                        depth: 1
                    },
                    o = [n, n, n, n, n, n];
                this.texture = new As(o), this._setTextureOptions(e), this.texture.isRenderTargetTexture = !0
            }
            fromEquirectangularTexture(t, e) {
                this.texture.type = e.type, this.texture.colorSpace = e.colorSpace, this.texture.generateMipmaps = e.generateMipmaps, this.texture.minFilter = e.minFilter, this.texture.magFilter = e.magFilter;
                let n = {
                        uniforms: {
                            tEquirect: {
                                value: null
                            }
                        },
                        vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
                        fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
                    },
                    o = new Ai(5, 5, 5),
                    r = new we({
                        name: "CubemapFromEquirect",
                        uniforms: Bo(n.uniforms),
                        vertexShader: n.vertexShader,
                        fragmentShader: n.fragmentShader,
                        side: on,
                        blending: zn
                    });
                r.uniforms.tEquirect.value = e;
                let s = new $t(o, r),
                    a = e.minFilter;
                return e.minFilter === xn && (e.minFilter = We), new ep(1, 10, this).update(t, s), e.minFilter = a, s.geometry.dispose(), s.material.dispose(), this
            }
            clear(t, e = !0, n = !0, o = !0) {
                let r = t.getRenderTarget();
                for (let s = 0; s < 6; s++) t.setRenderTarget(this, s), t.clear(e, n, o);
                t.setRenderTarget(r)
            }
        },
        pn = class extends be {
            constructor() {
                super(), this.isGroup = !0, this.type = "Group"
            }
        },
        Ad = {
            type: "move"
        },
        Tr = class {
            constructor() {
                this._targetRay = null, this._grip = null, this._hand = null
            }
            getHandSpace() {
                return this._hand === null && (this._hand = new pn, this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = {
                    pinching: !1
                }), this._hand
            }
            getTargetRaySpace() {
                return this._targetRay === null && (this._targetRay = new pn, this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new D, this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new D), this._targetRay
            }
            getGripSpace() {
                return this._grip === null && (this._grip = new pn, this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new D, this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new D), this._grip
            }
            dispatchEvent(t) {
                return this._targetRay !== null && this._targetRay.dispatchEvent(t), this._grip !== null && this._grip.dispatchEvent(t), this._hand !== null && this._hand.dispatchEvent(t), this
            }
            connect(t) {
                if (t && t.hand) {
                    let e = this._hand;
                    if (e)
                        for (let n of t.hand.values()) this._getHandJoint(e, n)
                }
                return this.dispatchEvent({
                    type: "connected",
                    data: t
                }), this
            }
            disconnect(t) {
                return this.dispatchEvent({
                    type: "disconnected",
                    data: t
                }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this
            }
            update(t, e, n) {
                let o = null,
                    r = null,
                    s = null,
                    a = this._targetRay,
                    p = this._grip,
                    f = this._hand;
                if (t && e.session.visibilityState !== "visible-blurred") {
                    if (f && t.hand) {
                        s = !0;
                        for (let g of t.hand.values()) {
                            let d = e.getJointPose(g, n),
                                m = this._getHandJoint(f, g);
                            d !== null && (m.matrix.fromArray(d.transform.matrix), m.matrix.decompose(m.position, m.rotation, m.scale), m.matrixWorldNeedsUpdate = !0, m.jointRadius = d.radius), m.visible = d !== null
                        }
                        let u = f.joints["index-finger-tip"],
                            l = f.joints["thumb-tip"],
                            c = u.position.distanceTo(l.position),
                            h = .02,
                            y = .005;
                        f.inputState.pinching && c > h + y ? (f.inputState.pinching = !1, this.dispatchEvent({
                            type: "pinchend",
                            handedness: t.handedness,
                            target: this
                        })) : !f.inputState.pinching && c <= h - y && (f.inputState.pinching = !0, this.dispatchEvent({
                            type: "pinchstart",
                            handedness: t.handedness,
                            target: this
                        }))
                    } else p !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (p.matrix.fromArray(r.transform.matrix), p.matrix.decompose(p.position, p.rotation, p.scale), p.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (p.hasLinearVelocity = !0, p.linearVelocity.copy(r.linearVelocity)) : p.hasLinearVelocity = !1, r.angularVelocity ? (p.hasAngularVelocity = !0, p.angularVelocity.copy(r.angularVelocity)) : p.hasAngularVelocity = !1));
                    a !== null && (o = e.getPose(t.targetRaySpace, n), o === null && r !== null && (o = r), o !== null && (a.matrix.fromArray(o.transform.matrix), a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = !0, o.linearVelocity ? (a.hasLinearVelocity = !0, a.linearVelocity.copy(o.linearVelocity)) : a.hasLinearVelocity = !1, o.angularVelocity ? (a.hasAngularVelocity = !0, a.angularVelocity.copy(o.angularVelocity)) : a.hasAngularVelocity = !1, this.dispatchEvent(Ad)))
                }
                return a !== null && (a.visible = o !== null), p !== null && (p.visible = r !== null), f !== null && (f.visible = s !== null), this
            }
            _getHandJoint(t, e) {
                if (t.joints[e.jointName] === void 0) {
                    let n = new pn;
                    n.matrixAutoUpdate = !1, n.visible = !1, t.joints[e.jointName] = n, t.add(n)
                }
                return t.joints[e.jointName]
            }
        };
    var Cs = class i {
            constructor(t, e = 1, n = 1e3) {
                this.isFog = !0, this.name = "", this.color = new yt(t), this.near = e, this.far = n
            }
            clone() {
                return new i(this.color, this.near, this.far)
            }
            toJSON() {
                return {
                    type: "Fog",
                    name: this.name,
                    color: this.color.getHex(),
                    near: this.near,
                    far: this.far
                }
            }
        },
        Rs = class extends be {
            constructor() {
                super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Je, this.environmentIntensity = 1, this.environmentRotation = new Je, this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", {
                    detail: this
                }))
            }
            copy(t, e) {
                return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this
            }
            toJSON(t) {
                let e = super.toJSON(t);
                return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e
            }
        },
        _r = class {
            constructor(t, e) {
                this.isInterleavedBuffer = !0, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = ja, this.updateRanges = [], this.version = 0, this.uuid = Mn()
            }
            onUploadCallback() {}
            set needsUpdate(t) {
                t === !0 && this.version++
            }
            setUsage(t) {
                return this.usage = t, this
            }
            addUpdateRange(t, e) {
                this.updateRanges.push({
                    start: t,
                    count: e
                })
            }
            clearUpdateRanges() {
                this.updateRanges.length = 0
            }
            copy(t) {
                return this.array = new t.array.constructor(t.array), this.count = t.count, this.stride = t.stride, this.usage = t.usage, this
            }
            copyAt(t, e, n) {
                t *= this.stride, n *= e.stride;
                for (let o = 0, r = this.stride; o < r; o++) this.array[t + o] = e.array[n + o];
                return this
            }
            set(t, e = 0) {
                return this.array.set(t, e), this
            }
            clone(t) {
                t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Mn()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
                let e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),
                    n = new this.constructor(e, this.stride);
                return n.setUsage(this.usage), n
            }
            onUpload(t) {
                return this.onUploadCallback = t, this
            }
            toJSON(t) {
                return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Mn()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), {
                    uuid: this.uuid,
                    buffer: this.array.buffer._uuid,
                    type: this.array.constructor.name,
                    stride: this.stride
                }
            }
        },
        nn = new D,
        Ar = class i {
            constructor(t, e, n, o = !1) {
                this.isInterleavedBufferAttribute = !0, this.name = "", this.data = t, this.itemSize = e, this.offset = n, this.normalized = o
            }
            get count() {
                return this.data.count
            }
            get array() {
                return this.data.array
            }
            set needsUpdate(t) {
                this.data.needsUpdate = t
            }
            applyMatrix4(t) {
                for (let e = 0, n = this.data.count; e < n; e++) nn.fromBufferAttribute(this, e), nn.applyMatrix4(t), this.setXYZ(e, nn.x, nn.y, nn.z);
                return this
            }
            applyNormalMatrix(t) {
                for (let e = 0, n = this.count; e < n; e++) nn.fromBufferAttribute(this, e), nn.applyNormalMatrix(t), this.setXYZ(e, nn.x, nn.y, nn.z);
                return this
            }
            transformDirection(t) {
                for (let e = 0, n = this.count; e < n; e++) nn.fromBufferAttribute(this, e), nn.transformDirection(t), this.setXYZ(e, nn.x, nn.y, nn.z);
                return this
            }
            getComponent(t, e) {
                let n = this.array[t * this.data.stride + this.offset + e];
                return this.normalized && (n = kn(n, this.array)), n
            }
            setComponent(t, e, n) {
                return this.normalized && (n = he(n, this.array)), this.data.array[t * this.data.stride + this.offset + e] = n, this
            }
            setX(t, e) {
                return this.normalized && (e = he(e, this.array)), this.data.array[t * this.data.stride + this.offset] = e, this
            }
            setY(t, e) {
                return this.normalized && (e = he(e, this.array)), this.data.array[t * this.data.stride + this.offset + 1] = e, this
            }
            setZ(t, e) {
                return this.normalized && (e = he(e, this.array)), this.data.array[t * this.data.stride + this.offset + 2] = e, this
            }
            setW(t, e) {
                return this.normalized && (e = he(e, this.array)), this.data.array[t * this.data.stride + this.offset + 3] = e, this
            }
            getX(t) {
                let e = this.data.array[t * this.data.stride + this.offset];
                return this.normalized && (e = kn(e, this.array)), e
            }
            getY(t) {
                let e = this.data.array[t * this.data.stride + this.offset + 1];
                return this.normalized && (e = kn(e, this.array)), e
            }
            getZ(t) {
                let e = this.data.array[t * this.data.stride + this.offset + 2];
                return this.normalized && (e = kn(e, this.array)), e
            }
            getW(t) {
                let e = this.data.array[t * this.data.stride + this.offset + 3];
                return this.normalized && (e = kn(e, this.array)), e
            }
            setXY(t, e, n) {
                return t = t * this.data.stride + this.offset, this.normalized && (e = he(e, this.array), n = he(n, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this
            }
            setXYZ(t, e, n, o) {
                return t = t * this.data.stride + this.offset, this.normalized && (e = he(e, this.array), n = he(n, this.array), o = he(o, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = o, this
            }
            setXYZW(t, e, n, o, r) {
                return t = t * this.data.stride + this.offset, this.normalized && (e = he(e, this.array), n = he(n, this.array), o = he(o, this.array), r = he(r, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = o, this.data.array[t + 3] = r, this
            }
            clone(t) {
                if (t === void 0) {
                    console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
                    let e = [];
                    for (let n = 0; n < this.count; n++) {
                        let o = n * this.data.stride + this.offset;
                        for (let r = 0; r < this.itemSize; r++) e.push(this.data.array[o + r])
                    }
                    return new le(new this.array.constructor(e), this.itemSize, this.normalized)
                } else return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new i(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized)
            }
            toJSON(t) {
                if (t === void 0) {
                    console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
                    let e = [];
                    for (let n = 0; n < this.count; n++) {
                        let o = n * this.data.stride + this.offset;
                        for (let r = 0; r < this.itemSize; r++) e.push(this.data.array[o + r])
                    }
                    return {
                        itemSize: this.itemSize,
                        type: this.array.constructor.name,
                        array: e,
                        normalized: this.normalized
                    }
                } else return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.toJSON(t)), {
                    isInterleavedBufferAttribute: !0,
                    itemSize: this.itemSize,
                    data: this.data.uuid,
                    offset: this.offset,
                    normalized: this.normalized
                }
            }
        };
    var ih = new D,
        oh = new se,
        rh = new se,
        Cd = new D,
        sh = new kt,
        Pa = new D,
        Au = new fn,
        ah = new kt,
        Cu = new Ro,
        Qi = class extends $t {
            constructor(t, e) {
                super(t, e), this.isSkinnedMesh = !0, this.type = "SkinnedMesh", this.bindMode = Nu, this.bindMatrix = new kt, this.bindMatrixInverse = new kt, this.boundingBox = null, this.boundingSphere = null
            }
            computeBoundingBox() {
                let t = this.geometry;
                this.boundingBox === null && (this.boundingBox = new wn), this.boundingBox.makeEmpty();
                let e = t.getAttribute("position");
                for (let n = 0; n < e.count; n++) this.getVertexPosition(n, Pa), this.boundingBox.expandByPoint(Pa)
            }
            computeBoundingSphere() {
                let t = this.geometry;
                this.boundingSphere === null && (this.boundingSphere = new fn), this.boundingSphere.makeEmpty();
                let e = t.getAttribute("position");
                for (let n = 0; n < e.count; n++) this.getVertexPosition(n, Pa), this.boundingSphere.expandByPoint(Pa)
            }
            copy(t, e) {
                return super.copy(t, e), this.bindMode = t.bindMode, this.bindMatrix.copy(t.bindMatrix), this.bindMatrixInverse.copy(t.bindMatrixInverse), this.skeleton = t.skeleton, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()), t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this
            }
            raycast(t, e) {
                let n = this.material,
                    o = this.matrixWorld;
                n !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Au.copy(this.boundingSphere), Au.applyMatrix4(o), t.ray.intersectsSphere(Au) !== !1 && (ah.copy(o).invert(), Cu.copy(t.ray).applyMatrix4(ah), !(this.boundingBox !== null && Cu.intersectsBox(this.boundingBox) === !1) && this._computeIntersections(t, e, Cu)))
            }
            getVertexPosition(t, e) {
                return super.getVertexPosition(t, e), this.applyBoneTransform(t, e), e
            }
            bind(t, e) {
                this.skeleton = t, e === void 0 && (this.updateMatrixWorld(!0), this.skeleton.calculateInverses(), e = this.matrixWorld), this.bindMatrix.copy(e), this.bindMatrixInverse.copy(e).invert()
            }
            pose() {
                this.skeleton.pose()
            }
            normalizeSkinWeights() {
                let t = new se,
                    e = this.geometry.attributes.skinWeight;
                for (let n = 0, o = e.count; n < o; n++) {
                    t.fromBufferAttribute(e, n);
                    let r = 1 / t.manhattanLength();
                    r !== 1 / 0 ? t.multiplyScalar(r) : t.set(1, 0, 0, 0), e.setXYZW(n, t.x, t.y, t.z, t.w)
                }
            }
            updateMatrixWorld(t) {
                super.updateMatrixWorld(t), this.bindMode === Nu ? this.bindMatrixInverse.copy(this.matrixWorld).invert() : this.bindMode === Qh ? this.bindMatrixInverse.copy(this.bindMatrix).invert() : console.warn("THREE.SkinnedMesh: Unrecognized bindMode: " + this.bindMode)
            }
            applyBoneTransform(t, e) {
                let n = this.skeleton,
                    o = this.geometry;
                oh.fromBufferAttribute(o.attributes.skinIndex, t), rh.fromBufferAttribute(o.attributes.skinWeight, t), ih.copy(e).applyMatrix4(this.bindMatrix), e.set(0, 0, 0);
                for (let r = 0; r < 4; r++) {
                    let s = rh.getComponent(r);
                    if (s !== 0) {
                        let a = oh.getComponent(r);
                        sh.multiplyMatrices(n.bones[a].matrixWorld, n.boneInverses[a]), e.addScaledVector(Cd.copy(ih).applyMatrix4(sh), s)
                    }
                }
                return e.applyMatrix4(this.bindMatrixInverse)
            }
        },
        Cr = class extends be {
            constructor() {
                super(), this.isBone = !0, this.type = "Bone"
            }
        },
        vo = class extends He {
            constructor(t = null, e = 1, n = 1, o, r, s, a, p, f = $e, u = $e, l, c) {
                super(null, s, a, p, f, u, o, r, l, c), this.isDataTexture = !0, this.image = {
                    data: t,
                    width: e,
                    height: n
                }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1
            }
        },
        ph = new kt,
        Rd = new kt,
        Lo = class i {
            constructor(t = [], e = []) {
                this.uuid = Mn(), this.bones = t.slice(0), this.boneInverses = e, this.boneMatrices = null, this.boneTexture = null, this.init()
            }
            init() {
                let t = this.bones,
                    e = this.boneInverses;
                if (this.boneMatrices = new Float32Array(t.length * 16), e.length === 0) this.calculateInverses();
                else if (t.length !== e.length) {
                    console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."), this.boneInverses = [];
                    for (let n = 0, o = this.bones.length; n < o; n++) this.boneInverses.push(new kt)
                }
            }
            calculateInverses() {
                this.boneInverses.length = 0;
                for (let t = 0, e = this.bones.length; t < e; t++) {
                    let n = new kt;
                    this.bones[t] && n.copy(this.bones[t].matrixWorld).invert(), this.boneInverses.push(n)
                }
            }
            pose() {
                for (let t = 0, e = this.bones.length; t < e; t++) {
                    let n = this.bones[t];
                    n && n.matrixWorld.copy(this.boneInverses[t]).invert()
                }
                for (let t = 0, e = this.bones.length; t < e; t++) {
                    let n = this.bones[t];
                    n && (n.parent && n.parent.isBone ? (n.matrix.copy(n.parent.matrixWorld).invert(), n.matrix.multiply(n.matrixWorld)) : n.matrix.copy(n.matrixWorld), n.matrix.decompose(n.position, n.quaternion, n.scale))
                }
            }
            update() {
                let t = this.bones,
                    e = this.boneInverses,
                    n = this.boneMatrices,
                    o = this.boneTexture;
                for (let r = 0, s = t.length; r < s; r++) {
                    let a = t[r] ? t[r].matrixWorld : Rd;
                    ph.multiplyMatrices(a, e[r]), ph.toArray(n, r * 16)
                }
                o !== null && (o.needsUpdate = !0)
            }
            clone() {
                return new i(this.bones, this.boneInverses)
            }
            computeBoneTexture() {
                let t = Math.sqrt(this.bones.length * 4);
                t = Math.ceil(t / 4) * 4, t = Math.max(t, 4);
                let e = new Float32Array(t * t * 4);
                e.set(this.boneMatrices);
                let n = new vo(e, t, t, Tn, Dn);
                return n.needsUpdate = !0, this.boneMatrices = e, this.boneTexture = n, this
            }
            getBoneByName(t) {
                for (let e = 0, n = this.bones.length; e < n; e++) {
                    let o = this.bones[e];
                    if (o.name === t) return o
                }
            }
            dispose() {
                this.boneTexture !== null && (this.boneTexture.dispose(), this.boneTexture = null)
            }
            fromJSON(t, e) {
                this.uuid = t.uuid;
                for (let n = 0, o = t.bones.length; n < o; n++) {
                    let r = t.bones[n],
                        s = e[r];
                    s === void 0 && (console.warn("THREE.Skeleton: No bone found with UUID:", r), s = new Cr), this.bones.push(s), this.boneInverses.push(new kt().fromArray(t.boneInverses[n]))
                }
                return this.init(), this
            }
            toJSON() {
                let t = {
                    metadata: {
                        version: 4.7,
                        type: "Skeleton",
                        generator: "Skeleton.toJSON"
                    },
                    bones: [],
                    boneInverses: []
                };
                t.uuid = this.uuid;
                let e = this.bones,
                    n = this.boneInverses;
                for (let o = 0, r = e.length; o < r; o++) {
                    let s = e[o];
                    t.bones.push(s.uuid);
                    let a = n[o];
                    t.boneInverses.push(a.toArray())
                }
                return t
            }
        },
        Xi = class extends le {
            constructor(t, e, n, o = 1) {
                super(t, e, n), this.isInstancedBufferAttribute = !0, this.meshPerAttribute = o
            }
            copy(t) {
                return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this
            }
            toJSON() {
                let t = super.toJSON();
                return t.meshPerAttribute = this.meshPerAttribute, t.isInstancedBufferAttribute = !0, t
            }
        },
        hr = new kt,
        fh = new kt,
        Ba = [],
        uh = new wn,
        vd = new kt,
        as = new $t,
        ps = new fn,
        ti = class extends $t {
            constructor(t, e, n) {
                super(t, e), this.isInstancedMesh = !0, this.instanceMatrix = new Xi(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
                for (let o = 0; o < n; o++) this.setMatrixAt(o, vd)
            }
            computeBoundingBox() {
                let t = this.geometry,
                    e = this.count;
                this.boundingBox === null && (this.boundingBox = new wn), t.boundingBox === null && t.computeBoundingBox(), this.boundingBox.makeEmpty();
                for (let n = 0; n < e; n++) this.getMatrixAt(n, hr), uh.copy(t.boundingBox).applyMatrix4(hr), this.boundingBox.union(uh)
            }
            computeBoundingSphere() {
                let t = this.geometry,
                    e = this.count;
                this.boundingSphere === null && (this.boundingSphere = new fn), t.boundingSphere === null && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
                for (let n = 0; n < e; n++) this.getMatrixAt(n, hr), ps.copy(t.boundingSphere).applyMatrix4(hr), this.boundingSphere.union(ps)
            }
            copy(t, e) {
                return super.copy(t, e), this.instanceMatrix.copy(t.instanceMatrix), t.morphTexture !== null && (this.morphTexture = t.morphTexture.clone()), t.instanceColor !== null && (this.instanceColor = t.instanceColor.clone()), this.count = t.count, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()), t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this
            }
            getColorAt(t, e) {
                e.fromArray(this.instanceColor.array, t * 3)
            }
            getMatrixAt(t, e) {
                e.fromArray(this.instanceMatrix.array, t * 16)
            }
            getMorphAt(t, e) {
                let n = e.morphTargetInfluences,
                    o = this.morphTexture.source.data.data,
                    r = n.length + 1,
                    s = t * r + 1;
                for (let a = 0; a < n.length; a++) n[a] = o[s + a]
            }
            raycast(t, e) {
                let n = this.matrixWorld,
                    o = this.count;
                if (as.geometry = this.geometry, as.material = this.material, as.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), ps.copy(this.boundingSphere), ps.applyMatrix4(n), t.ray.intersectsSphere(ps) !== !1))
                    for (let r = 0; r < o; r++) {
                        this.getMatrixAt(r, hr), fh.multiplyMatrices(n, hr), as.matrixWorld = fh, as.raycast(t, Ba);
                        for (let s = 0, a = Ba.length; s < a; s++) {
                            let p = Ba[s];
                            p.instanceId = r, p.object = this, e.push(p)
                        }
                        Ba.length = 0
                    }
            }
            setColorAt(t, e) {
                this.instanceColor === null && (this.instanceColor = new Xi(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), e.toArray(this.instanceColor.array, t * 3)
            }
            setMatrixAt(t, e) {
                e.toArray(this.instanceMatrix.array, t * 16)
            }
            setMorphAt(t, e) {
                let n = e.morphTargetInfluences,
                    o = n.length + 1;
                this.morphTexture === null && (this.morphTexture = new vo(new Float32Array(o * this.count), o, this.count, Fp, Dn));
                let r = this.morphTexture.source.data.data,
                    s = 0;
                for (let f = 0; f < n.length; f++) s += n[f];
                let a = this.geometry.morphTargetsRelative ? 1 : 1 - s,
                    p = o * t;
                r[p] = a, r.set(n, p + 1)
            }
            updateMorphTargets() {}
            dispose() {
                this.dispatchEvent({
                    type: "dispose"
                }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null)
            }
        },
        Ru = new D,
        Ld = new D,
        Sd = new Zt,
        Xn = class {
            constructor(t = new D(1, 0, 0), e = 0) {
                this.isPlane = !0, this.normal = t, this.constant = e
            }
            set(t, e) {
                return this.normal.copy(t), this.constant = e, this
            }
            setComponents(t, e, n, o) {
                return this.normal.set(t, e, n), this.constant = o, this
            }
            setFromNormalAndCoplanarPoint(t, e) {
                return this.normal.copy(t), this.constant = -e.dot(this.normal), this
            }
            setFromCoplanarPoints(t, e, n) {
                let o = Ru.subVectors(n, e).cross(Ld.subVectors(t, e)).normalize();
                return this.setFromNormalAndCoplanarPoint(o, t), this
            }
            copy(t) {
                return this.normal.copy(t.normal), this.constant = t.constant, this
            }
            normalize() {
                let t = 1 / this.normal.length();
                return this.normal.multiplyScalar(t), this.constant *= t, this
            }
            negate() {
                return this.constant *= -1, this.normal.negate(), this
            }
            distanceToPoint(t) {
                return this.normal.dot(t) + this.constant
            }
            distanceToSphere(t) {
                return this.distanceToPoint(t.center) - t.radius
            }
            projectPoint(t, e) {
                return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t))
            }
            intersectLine(t, e) {
                let n = t.delta(Ru),
                    o = this.normal.dot(n);
                if (o === 0) return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
                let r = -(t.start.dot(this.normal) + this.constant) / o;
                return r < 0 || r > 1 ? null : e.copy(t.start).addScaledVector(n, r)
            }
            intersectsLine(t) {
                let e = this.distanceToPoint(t.start),
                    n = this.distanceToPoint(t.end);
                return e < 0 && n > 0 || n < 0 && e > 0
            }
            intersectsBox(t) {
                return t.intersectsPlane(this)
            }
            intersectsSphere(t) {
                return t.intersectsPlane(this)
            }
            coplanarPoint(t) {
                return t.copy(this.normal).multiplyScalar(-this.constant)
            }
            applyMatrix4(t, e) {
                let n = e || Sd.getNormalMatrix(t),
                    o = this.coplanarPoint(Ru).applyMatrix4(t),
                    r = this.normal.applyMatrix3(n).normalize();
                return this.constant = -o.dot(r), this
            }
            translate(t) {
                return this.constant -= t.dot(this.normal), this
            }
            equals(t) {
                return t.normal.equals(this.normal) && t.constant === this.constant
            }
            clone() {
                return new this.constructor().copy(this)
            }
        },
        go = new fn,
        Md = new at(.5, .5),
        ka = new D,
        Rr = class {
            constructor(t = new Xn, e = new Xn, n = new Xn, o = new Xn, r = new Xn, s = new Xn) {
                this.planes = [t, e, n, o, r, s]
            }
            set(t, e, n, o, r, s) {
                let a = this.planes;
                return a[0].copy(t), a[1].copy(e), a[2].copy(n), a[3].copy(o), a[4].copy(r), a[5].copy(s), this
            }
            copy(t) {
                let e = this.planes;
                for (let n = 0; n < 6; n++) e[n].copy(t.planes[n]);
                return this
            }
            setFromProjectionMatrix(t, e = Hn, n = !1) {
                let o = this.planes,
                    r = t.elements,
                    s = r[0],
                    a = r[1],
                    p = r[2],
                    f = r[3],
                    u = r[4],
                    l = r[5],
                    c = r[6],
                    h = r[7],
                    y = r[8],
                    g = r[9],
                    d = r[10],
                    m = r[11],
                    x = r[12],
                    E = r[13],
                    b = r[14],
                    S = r[15];
                if (o[0].setComponents(f - s, h - u, m - y, S - x).normalize(), o[1].setComponents(f + s, h + u, m + y, S + x).normalize(), o[2].setComponents(f + a, h + l, m + g, S + E).normalize(), o[3].setComponents(f - a, h - l, m - g, S - E).normalize(), n) o[4].setComponents(p, c, d, b).normalize(), o[5].setComponents(f - p, h - c, m - d, S - b).normalize();
                else if (o[4].setComponents(f - p, h - c, m - d, S - b).normalize(), e === Hn) o[5].setComponents(f + p, h + c, m + d, S + b).normalize();
                else if (e === bs) o[5].setComponents(p, c, d, b).normalize();
                else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
                return this
            }
            intersectsObject(t) {
                if (t.boundingSphere !== void 0) t.boundingSphere === null && t.computeBoundingSphere(), go.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
                else {
                    let e = t.geometry;
                    e.boundingSphere === null && e.computeBoundingSphere(), go.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)
                }
                t.material && t.material.flat0 || hBound(go);
                return this.intersectsSphere(go)
            }
            intersectsSprite(t) {
                go.center.set(0, 0, 0);
                let e = Md.distanceTo(t.center);
                return go.radius = .7071067811865476 + e, go.applyMatrix4(t.matrixWorld), this.intersectsSphere(go)
            }
            intersectsSphere(t) {
                let e = this.planes,
                    n = t.center,
                    o = -t.radius;
                for (let r = 0; r < 6; r++)
                    if (e[r].distanceToPoint(n) < o) return !1;
                return !0
            }
            intersectsBox(t) {
                let e = this.planes;
                for (let n = 0; n < 6; n++) {
                    let o = e[n];
                    if (ka.x = o.normal.x > 0 ? t.max.x : t.min.x, ka.y = o.normal.y > 0 ? t.max.y : t.min.y, ka.z = o.normal.z > 0 ? t.max.z : t.min.z, o.distanceToPoint(ka) < 0) return !1
                }
                return !0
            }
            containsPoint(t) {
                let e = this.planes;
                for (let n = 0; n < 6; n++)
                    if (e[n].distanceToPoint(t) < 0) return !1;
                return !0
            }
            clone() {
                return new this.constructor().copy(this)
            }
        };
    var vr = class extends un {
            constructor(t) {
                super(), this.isLineBasicMaterial = !0, this.type = "LineBasicMaterial", this.color = new yt(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = !0, this.setValues(t)
            }
            copy(t) {
                return super.copy(t), this.color.copy(t.color), this.map = t.map, this.linewidth = t.linewidth, this.linecap = t.linecap, this.linejoin = t.linejoin, this.fog = t.fog, this
            }
        },
        ip = new D,
        op = new D,
        lh = new kt,
        fs = new Ro,
        Ha = new fn,
        vu = new D,
        ch = new D,
        So = class extends be {
            constructor(t = new xe, e = new vr) {
                super(), this.isLine = !0, this.type = "Line", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets()
            }
            copy(t, e) {
                return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this
            }
            computeLineDistances() {
                let t = this.geometry;
                if (t.index === null) {
                    let e = t.attributes.position,
                        n = [0];
                    for (let o = 1, r = e.count; o < r; o++) ip.fromBufferAttribute(e, o - 1), op.fromBufferAttribute(e, o), n[o] = n[o - 1], n[o] += ip.distanceTo(op);
                    t.setAttribute("lineDistance", new Jt(n, 1))
                } else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
                return this
            }
            raycast(t, e) {
                let n = this.geometry,
                    o = this.matrixWorld,
                    r = t.params.Line.threshold,
                    s = n.drawRange;
                if (n.boundingSphere === null && n.computeBoundingSphere(), Ha.copy(n.boundingSphere), Ha.applyMatrix4(o), Ha.radius += r, t.ray.intersectsSphere(Ha) === !1) return;
                lh.copy(o).invert(), fs.copy(t.ray).applyMatrix4(lh);
                let a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3),
                    p = a * a,
                    f = this.isLineSegments ? 2 : 1,
                    u = n.index,
                    c = n.attributes.position;
                if (u !== null) {
                    let h = Math.max(0, s.start),
                        y = Math.min(u.count, s.start + s.count);
                    for (let g = h, d = y - 1; g < d; g += f) {
                        let m = u.getX(g),
                            x = u.getX(g + 1),
                            E = Fa(this, t, fs, p, m, x, g);
                        E && e.push(E)
                    }
                    if (this.isLineLoop) {
                        let g = u.getX(y - 1),
                            d = u.getX(h),
                            m = Fa(this, t, fs, p, g, d, y - 1);
                        m && e.push(m)
                    }
                } else {
                    let h = Math.max(0, s.start),
                        y = Math.min(c.count, s.start + s.count);
                    for (let g = h, d = y - 1; g < d; g += f) {
                        let m = Fa(this, t, fs, p, g, g + 1, g);
                        m && e.push(m)
                    }
                    if (this.isLineLoop) {
                        let g = Fa(this, t, fs, p, y - 1, h, y - 1);
                        g && e.push(g)
                    }
                }
            }
            updateMorphTargets() {
                let e = this.geometry.morphAttributes,
                    n = Object.keys(e);
                if (n.length > 0) {
                    let o = e[n[0]];
                    if (o !== void 0) {
                        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
                        for (let r = 0, s = o.length; r < s; r++) {
                            let a = o[r].name || String(r);
                            this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r
                        }
                    }
                }
            }
        };

    function Fa(i, t, e, n, o, r, s) {
        let a = i.geometry.attributes.position;
        if (ip.fromBufferAttribute(a, o), op.fromBufferAttribute(a, r), e.distanceSqToSegment(ip, op, vu, ch) > n) return;
        vu.applyMatrix4(i.matrixWorld);
        let f = t.ray.origin.distanceTo(vu);
        if (!(f < t.near || f > t.far)) return {
            distance: f,
            point: ch.clone().applyMatrix4(i.matrixWorld),
            index: s,
            face: null,
            faceIndex: null,
            barycoord: null,
            object: i
        }
    }
    var hh = new D,
        mh = new D,
        vs = class extends So {
            constructor(t, e) {
                super(t, e), this.isLineSegments = !0, this.type = "LineSegments"
            }
            computeLineDistances() {
                let t = this.geometry;
                if (t.index === null) {
                    let e = t.attributes.position,
                        n = [];
                    for (let o = 0, r = e.count; o < r; o += 2) hh.fromBufferAttribute(e, o), mh.fromBufferAttribute(e, o + 1), n[o] = o === 0 ? 0 : n[o - 1], n[o + 1] = n[o] + hh.distanceTo(mh);
                    t.setAttribute("lineDistance", new Jt(n, 1))
                } else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
                return this
            }
        },
        Ls = class extends So {
            constructor(t, e) {
                super(t, e), this.isLineLoop = !0, this.type = "LineLoop"
            }
        },
        Lr = class extends un {
            constructor(t) {
                super(), this.isPointsMaterial = !0, this.type = "PointsMaterial", this.color = new yt(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.fog = !0, this.setValues(t)
            }
            copy(t) {
                return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.size = t.size, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this
            }
        },
        dh = new kt,
        Ou = new Ro,
        za = new fn,
        $a = new D,
        Mo = class extends be {
            constructor(t = new xe, e = new Lr) {
                super(), this.isPoints = !0, this.type = "Points", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets()
            }
            copy(t, e) {
                return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this
            }
            raycast(t, e) {
                let n = this.geometry,
                    o = this.matrixWorld,
                    r = t.params.Points.threshold,
                    s = n.drawRange;
                if (n.boundingSphere === null && n.computeBoundingSphere(), za.copy(n.boundingSphere), za.applyMatrix4(o), za.radius += r, t.ray.intersectsSphere(za) === !1) return;
                dh.copy(o).invert(), Ou.copy(t.ray).applyMatrix4(dh);
                let a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3),
                    p = a * a,
                    f = n.index,
                    l = n.attributes.position;
                if (f !== null) {
                    let c = Math.max(0, s.start),
                        h = Math.min(f.count, s.start + s.count);
                    for (let y = c, g = h; y < g; y++) {
                        let d = f.getX(y);
                        $a.fromBufferAttribute(l, d), yh($a, d, p, o, t, e, this)
                    }
                } else {
                    let c = Math.max(0, s.start),
                        h = Math.min(l.count, s.start + s.count);
                    for (let y = c, g = h; y < g; y++) $a.fromBufferAttribute(l, y), yh($a, y, p, o, t, e, this)
                }
            }
            updateMorphTargets() {
                let e = this.geometry.morphAttributes,
                    n = Object.keys(e);
                if (n.length > 0) {
                    let o = e[n[0]];
                    if (o !== void 0) {
                        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
                        for (let r = 0, s = o.length; r < s; r++) {
                            let a = o[r].name || String(r);
                            this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r
                        }
                    }
                }
            }
        };

    function yh(i, t, e, n, o, r, s) {
        let a = Ou.distanceSqToPoint(i);
        if (a < e) {
            let p = new D;
            Ou.closestPointToPoint(i, p), p.applyMatrix4(n);
            let f = o.ray.origin.distanceTo(p);
            if (f < o.near || f > o.far) return;
            r.push({
                distance: f,
                distanceToRay: Math.sqrt(a),
                point: p,
                index: t,
                face: null,
                faceIndex: null,
                barycoord: null,
                object: s
            })
        }
    }
    var Ss = class extends He {
            constructor(t, e, n = Ji, o, r, s, a = $e, p = $e, f, u = br, l = 1) {
                if (u !== br && u !== Br) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
                let c = {
                    width: t,
                    height: e,
                    depth: l
                };
                super(c, o, r, s, a, p, u, n, f), this.isDepthTexture = !0, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null
            }
            copy(t) {
                return super.copy(t), this.source = new xr(Object.assign({}, t.image)), this.compareFunction = t.compareFunction, this
            }
            toJSON(t) {
                let e = super.toJSON(t);
                return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e
            }
        },
        Ms = class extends He {
            constructor(t = null) {
                super(), this.sourceTexture = t, this.isExternalTexture = !0
            }
            copy(t) {
                return super.copy(t), this.sourceTexture = t.sourceTexture, this
            }
        };
    var ei = class i extends xe {
            constructor(t = 1, e = 1, n = 1, o = 32, r = 1, s = !1, a = 0, p = Math.PI * 2) {
                super(), this.type = "CylinderGeometry", this.parameters = {
                    radiusTop: t,
                    radiusBottom: e,
                    height: n,
                    radialSegments: o,
                    heightSegments: r,
                    openEnded: s,
                    thetaStart: a,
                    thetaLength: p
                };
                let f = this;
                o = Math.floor(o), r = Math.floor(r);
                let u = [],
                    l = [],
                    c = [],
                    h = [],
                    y = 0,
                    g = [],
                    d = n / 2,
                    m = 0;
                x(), s === !1 && (t > 0 && E(!0), e > 0 && E(!1)), this.setIndex(u), this.setAttribute("position", new Jt(l, 3)), this.setAttribute("normal", new Jt(c, 3)), this.setAttribute("uv", new Jt(h, 2));

                function x() {
                    let b = new D,
                        S = new D,
                        v = 0,
                        L = (e - t) / n;
                    for (let I = 0; I <= r; I++) {
                        let C = [],
                            _ = I / r,
                            V = _ * (e - t) + t;
                        for (let O = 0; O <= o; O++) {
                            let H = O / o,
                                W = H * p + a,
                                Q = Math.sin(W),
                                Z = Math.cos(W);
                            S.x = V * Q, S.y = -_ * n + d, S.z = V * Z, l.push(S.x, S.y, S.z), b.set(Q, L, Z).normalize(), c.push(b.x, b.y, b.z), h.push(H, 1 - _), C.push(y++)
                        }
                        g.push(C)
                    }
                    for (let I = 0; I < o; I++)
                        for (let C = 0; C < r; C++) {
                            let _ = g[C][I],
                                V = g[C + 1][I],
                                O = g[C + 1][I + 1],
                                H = g[C][I + 1];
                            (t > 0 || C !== 0) && (u.push(_, V, H), v += 3), (e > 0 || C !== r - 1) && (u.push(V, O, H), v += 3)
                        }
                    f.addGroup(m, v, 0), m += v
                }

                function E(b) {
                    let S = y,
                        v = new at,
                        L = new D,
                        I = 0,
                        C = b === !0 ? t : e,
                        _ = b === !0 ? 1 : -1;
                    for (let O = 1; O <= o; O++) l.push(0, d * _, 0), c.push(0, _, 0), h.push(.5, .5), y++;
                    let V = y;
                    for (let O = 0; O <= o; O++) {
                        let W = O / o * p + a,
                            Q = Math.cos(W),
                            Z = Math.sin(W);
                        L.x = C * Z, L.y = d * _, L.z = C * Q, l.push(L.x, L.y, L.z), c.push(0, _, 0), v.x = Q * .5 + .5, v.y = Z * .5 * _ + .5, h.push(v.x, v.y), y++
                    }
                    for (let O = 0; O < o; O++) {
                        let H = S + O,
                            W = V + O;
                        b === !0 ? u.push(W, W + 1, H) : u.push(W + 1, W, H), I += 3
                    }
                    f.addGroup(m, I, b === !0 ? 1 : 2), m += I
                }
            }
            copy(t) {
                return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
            }
            static fromJSON(t) {
                return new i(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength)
            }
        },
        Ds = class i extends ei {
            constructor(t = 1, e = 1, n = 32, o = 1, r = !1, s = 0, a = Math.PI * 2) {
                super(0, t, e, n, o, r, s, a), this.type = "ConeGeometry", this.parameters = {
                    radius: t,
                    height: e,
                    radialSegments: n,
                    heightSegments: o,
                    openEnded: r,
                    thetaStart: s,
                    thetaLength: a
                }
            }
            static fromJSON(t) {
                return new i(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength)
            }
        },
        rp = class i extends xe {
            constructor(t = [], e = [], n = 1, o = 0) {
                super(), this.type = "PolyhedronGeometry", this.parameters = {
                    vertices: t,
                    indices: e,
                    radius: n,
                    detail: o
                };
                let r = [],
                    s = [];
                a(o), f(n), u(), this.setAttribute("position", new Jt(r, 3)), this.setAttribute("normal", new Jt(r.slice(), 3)), this.setAttribute("uv", new Jt(s, 2)), o === 0 ? this.computeVertexNormals() : this.normalizeNormals();

                function a(x) {
                    let E = new D,
                        b = new D,
                        S = new D;
                    for (let v = 0; v < e.length; v += 3) h(e[v + 0], E), h(e[v + 1], b), h(e[v + 2], S), p(E, b, S, x)
                }

                function p(x, E, b, S) {
                    let v = S + 1,
                        L = [];
                    for (let I = 0; I <= v; I++) {
                        L[I] = [];
                        let C = x.clone().lerp(b, I / v),
                            _ = E.clone().lerp(b, I / v),
                            V = v - I;
                        for (let O = 0; O <= V; O++) O === 0 && I === v ? L[I][O] = C : L[I][O] = C.clone().lerp(_, O / V)
                    }
                    for (let I = 0; I < v; I++)
                        for (let C = 0; C < 2 * (v - I) - 1; C++) {
                            let _ = Math.floor(C / 2);
                            C % 2 === 0 ? (c(L[I][_ + 1]), c(L[I + 1][_]), c(L[I][_])) : (c(L[I][_ + 1]), c(L[I + 1][_ + 1]), c(L[I + 1][_]))
                        }
                }

                function f(x) {
                    let E = new D;
                    for (let b = 0; b < r.length; b += 3) E.x = r[b + 0], E.y = r[b + 1], E.z = r[b + 2], E.normalize().multiplyScalar(x), r[b + 0] = E.x, r[b + 1] = E.y, r[b + 2] = E.z
                }

                function u() {
                    let x = new D;
                    for (let E = 0; E < r.length; E += 3) {
                        x.x = r[E + 0], x.y = r[E + 1], x.z = r[E + 2];
                        let b = d(x) / 2 / Math.PI + .5,
                            S = m(x) / Math.PI + .5;
                        s.push(b, 1 - S)
                    }
                    y(), l()
                }

                function l() {
                    for (let x = 0; x < s.length; x += 6) {
                        let E = s[x + 0],
                            b = s[x + 2],
                            S = s[x + 4],
                            v = Math.max(E, b, S),
                            L = Math.min(E, b, S);
                        v > .9 && L < .1 && (E < .2 && (s[x + 0] += 1), b < .2 && (s[x + 2] += 1), S < .2 && (s[x + 4] += 1))
                    }
                }

                function c(x) {
                    r.push(x.x, x.y, x.z)
                }

                function h(x, E) {
                    let b = x * 3;
                    E.x = t[b + 0], E.y = t[b + 1], E.z = t[b + 2]
                }

                function y() {
                    let x = new D,
                        E = new D,
                        b = new D,
                        S = new D,
                        v = new at,
                        L = new at,
                        I = new at;
                    for (let C = 0, _ = 0; C < r.length; C += 9, _ += 6) {
                        x.set(r[C + 0], r[C + 1], r[C + 2]), E.set(r[C + 3], r[C + 4], r[C + 5]), b.set(r[C + 6], r[C + 7], r[C + 8]), v.set(s[_ + 0], s[_ + 1]), L.set(s[_ + 2], s[_ + 3]), I.set(s[_ + 4], s[_ + 5]), S.copy(x).add(E).add(b).divideScalar(3);
                        let V = d(S);
                        g(v, _ + 0, x, V), g(L, _ + 2, E, V), g(I, _ + 4, b, V)
                    }
                }

                function g(x, E, b, S) {
                    S < 0 && x.x === 1 && (s[E] = x.x - 1), b.x === 0 && b.z === 0 && (s[E] = S / 2 / Math.PI + .5)
                }

                function d(x) {
                    return Math.atan2(x.z, -x.x)
                }

                function m(x) {
                    return Math.atan2(-x.y, Math.sqrt(x.x * x.x + x.z * x.z))
                }
            }
            copy(t) {
                return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
            }
            static fromJSON(t) {
                return new i(t.vertices, t.indices, t.radius, t.details)
            }
        };
    var En = class {
            constructor() {
                this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = !1, this.cacheArcLengths = null
            }
            getPoint() {
                console.warn("THREE.Curve: .getPoint() not implemented.")
            }
            getPointAt(t, e) {
                let n = this.getUtoTmapping(t);
                return this.getPoint(n, e)
            }
            getPoints(t = 5) {
                let e = [];
                for (let n = 0; n <= t; n++) e.push(this.getPoint(n / t));
                return e
            }
            getSpacedPoints(t = 5) {
                let e = [];
                for (let n = 0; n <= t; n++) e.push(this.getPointAt(n / t));
                return e
            }
            getLength() {
                let t = this.getLengths();
                return t[t.length - 1]
            }
            getLengths(t = this.arcLengthDivisions) {
                if (this.cacheArcLengths && this.cacheArcLengths.length === t + 1 && !this.needsUpdate) return this.cacheArcLengths;
                this.needsUpdate = !1;
                let e = [],
                    n, o = this.getPoint(0),
                    r = 0;
                e.push(0);
                for (let s = 1; s <= t; s++) n = this.getPoint(s / t), r += n.distanceTo(o), e.push(r), o = n;
                return this.cacheArcLengths = e, e
            }
            updateArcLengths() {
                this.needsUpdate = !0, this.getLengths()
            }
            getUtoTmapping(t, e = null) {
                let n = this.getLengths(),
                    o = 0,
                    r = n.length,
                    s;
                e ? s = e : s = t * n[r - 1];
                let a = 0,
                    p = r - 1,
                    f;
                for (; a <= p;)
                    if (o = Math.floor(a + (p - a) / 2), f = n[o] - s, f < 0) a = o + 1;
                    else if (f > 0) p = o - 1;
                else {
                    p = o;
                    break
                }
                if (o = p, n[o] === s) return o / (r - 1);
                let u = n[o],
                    c = n[o + 1] - u,
                    h = (s - u) / c;
                return (o + h) / (r - 1)
            }
            getTangent(t, e) {
                let o = t - 1e-4,
                    r = t + 1e-4;
                o < 0 && (o = 0), r > 1 && (r = 1);
                let s = this.getPoint(o),
                    a = this.getPoint(r),
                    p = e || (s.isVector2 ? new at : new D);
                return p.copy(a).sub(s).normalize(), p
            }
            getTangentAt(t, e) {
                let n = this.getUtoTmapping(t);
                return this.getTangent(n, e)
            }
            computeFrenetFrames(t, e = !1) {
                let n = new D,
                    o = [],
                    r = [],
                    s = [],
                    a = new D,
                    p = new kt;
                for (let h = 0; h <= t; h++) {
                    let y = h / t;
                    o[h] = this.getTangentAt(y, new D)
                }
                r[0] = new D, s[0] = new D;
                let f = Number.MAX_VALUE,
                    u = Math.abs(o[0].x),
                    l = Math.abs(o[0].y),
                    c = Math.abs(o[0].z);
                u <= f && (f = u, n.set(1, 0, 0)), l <= f && (f = l, n.set(0, 1, 0)), c <= f && n.set(0, 0, 1), a.crossVectors(o[0], n).normalize(), r[0].crossVectors(o[0], a), s[0].crossVectors(o[0], r[0]);
                for (let h = 1; h <= t; h++) {
                    if (r[h] = r[h - 1].clone(), s[h] = s[h - 1].clone(), a.crossVectors(o[h - 1], o[h]), a.length() > Number.EPSILON) {
                        a.normalize();
                        let y = Math.acos(Qt(o[h - 1].dot(o[h]), -1, 1));
                        r[h].applyMatrix4(p.makeRotationAxis(a, y))
                    }
                    s[h].crossVectors(o[h], r[h])
                }
                if (e === !0) {
                    let h = Math.acos(Qt(r[0].dot(r[t]), -1, 1));
                    h /= t, o[0].dot(a.crossVectors(r[0], r[t])) > 0 && (h = -h);
                    for (let y = 1; y <= t; y++) r[y].applyMatrix4(p.makeRotationAxis(o[y], h * y)), s[y].crossVectors(o[y], r[y])
                }
                return {
                    tangents: o,
                    normals: r,
                    binormals: s
                }
            }
            clone() {
                return new this.constructor().copy(this)
            }
            copy(t) {
                return this.arcLengthDivisions = t.arcLengthDivisions, this
            }
            toJSON() {
                let t = {
                    metadata: {
                        version: 4.7,
                        type: "Curve",
                        generator: "Curve.toJSON"
                    }
                };
                return t.arcLengthDivisions = this.arcLengthDivisions, t.type = this.type, t
            }
            fromJSON(t) {
                return this.arcLengthDivisions = t.arcLengthDivisions, this
            }
        },
        Sr = class extends En {
            constructor(t = 0, e = 0, n = 1, o = 1, r = 0, s = Math.PI * 2, a = !1, p = 0) {
                super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = n, this.yRadius = o, this.aStartAngle = r, this.aEndAngle = s, this.aClockwise = a, this.aRotation = p
            }
            getPoint(t, e = new at) {
                let n = e,
                    o = Math.PI * 2,
                    r = this.aEndAngle - this.aStartAngle,
                    s = Math.abs(r) < Number.EPSILON;
                for (; r < 0;) r += o;
                for (; r > o;) r -= o;
                r < Number.EPSILON && (s ? r = 0 : r = o), this.aClockwise === !0 && !s && (r === o ? r = -o : r = r - o);
                let a = this.aStartAngle + t * r,
                    p = this.aX + this.xRadius * Math.cos(a),
                    f = this.aY + this.yRadius * Math.sin(a);
                if (this.aRotation !== 0) {
                    let u = Math.cos(this.aRotation),
                        l = Math.sin(this.aRotation),
                        c = p - this.aX,
                        h = f - this.aY;
                    p = c * u - h * l + this.aX, f = c * l + h * u + this.aY
                }
                return n.set(p, f)
            }
            copy(t) {
                return super.copy(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this
            }
            toJSON() {
                let t = super.toJSON();
                return t.aX = this.aX, t.aY = this.aY, t.xRadius = this.xRadius, t.yRadius = this.yRadius, t.aStartAngle = this.aStartAngle, t.aEndAngle = this.aEndAngle, t.aClockwise = this.aClockwise, t.aRotation = this.aRotation, t
            }
            fromJSON(t) {
                return super.fromJSON(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this
            }
        },
        sp = class extends Sr {
            constructor(t, e, n, o, r, s) {
                super(t, e, n, n, o, r, s), this.isArcCurve = !0, this.type = "ArcCurve"
            }
        };

    function cl() {
        let i = 0,
            t = 0,
            e = 0,
            n = 0;

        function o(r, s, a, p) {
            i = r, t = a, e = -3 * r + 3 * s - 2 * a - p, n = 2 * r - 2 * s + a + p
        }
        return {
            initCatmullRom: function(r, s, a, p, f) {
                o(s, a, f * (a - r), f * (p - s))
            },
            initNonuniformCatmullRom: function(r, s, a, p, f, u, l) {
                let c = (s - r) / f - (a - r) / (f + u) + (a - s) / u,
                    h = (a - s) / u - (p - s) / (u + l) + (p - a) / l;
                c *= u, h *= u, o(s, a, c, h)
            },
            calc: function(r) {
                let s = r * r,
                    a = s * r;
                return i + t * r + e * s + n * a
            }
        }
    }
    var Wa = new D,
        Lu = new cl,
        Su = new cl,
        Mu = new cl,
        Mr = class extends En {
            constructor(t = [], e = !1, n = "centripetal", o = .5) {
                super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = o
            }
            getPoint(t, e = new D) {
                let n = e,
                    o = this.points,
                    r = o.length,
                    s = (r - (this.closed ? 0 : 1)) * t,
                    a = Math.floor(s),
                    p = s - a;
                this.closed ? a += a > 0 ? 0 : (Math.floor(Math.abs(a) / r) + 1) * r : p === 0 && a === r - 1 && (a = r - 2, p = 1);
                let f, u;
                this.closed || a > 0 ? f = o[(a - 1) % r] : (Wa.subVectors(o[0], o[1]).add(o[0]), f = Wa);
                let l = o[a % r],
                    c = o[(a + 1) % r];
                if (this.closed || a + 2 < r ? u = o[(a + 2) % r] : (Wa.subVectors(o[r - 1], o[r - 2]).add(o[r - 1]), u = Wa), this.curveType === "centripetal" || this.curveType === "chordal") {
                    let h = this.curveType === "chordal" ? .5 : .25,
                        y = Math.pow(f.distanceToSquared(l), h),
                        g = Math.pow(l.distanceToSquared(c), h),
                        d = Math.pow(c.distanceToSquared(u), h);
                    g < 1e-4 && (g = 1), y < 1e-4 && (y = g), d < 1e-4 && (d = g), Lu.initNonuniformCatmullRom(f.x, l.x, c.x, u.x, y, g, d), Su.initNonuniformCatmullRom(f.y, l.y, c.y, u.y, y, g, d), Mu.initNonuniformCatmullRom(f.z, l.z, c.z, u.z, y, g, d)
                } else this.curveType === "catmullrom" && (Lu.initCatmullRom(f.x, l.x, c.x, u.x, this.tension), Su.initCatmullRom(f.y, l.y, c.y, u.y, this.tension), Mu.initCatmullRom(f.z, l.z, c.z, u.z, this.tension));
                return n.set(Lu.calc(p), Su.calc(p), Mu.calc(p)), n
            }
            copy(t) {
                super.copy(t), this.points = [];
                for (let e = 0, n = t.points.length; e < n; e++) {
                    let o = t.points[e];
                    this.points.push(o.clone())
                }
                return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this
            }
            toJSON() {
                let t = super.toJSON();
                t.points = [];
                for (let e = 0, n = this.points.length; e < n; e++) {
                    let o = this.points[e];
                    t.points.push(o.toArray())
                }
                return t.closed = this.closed, t.curveType = this.curveType, t.tension = this.tension, t
            }
            fromJSON(t) {
                super.fromJSON(t), this.points = [];
                for (let e = 0, n = t.points.length; e < n; e++) {
                    let o = t.points[e];
                    this.points.push(new D().fromArray(o))
                }
                return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this
            }
        };

    function gh(i, t, e, n, o) {
        let r = (n - t) * .5,
            s = (o - e) * .5,
            a = i * i,
            p = i * a;
        return (2 * e - 2 * n + r + s) * p + (-3 * e + 3 * n - 2 * r - s) * a + r * i + e
    }

    function Dd(i, t) {
        let e = 1 - i;
        return e * e * t
    }

    function Id(i, t) {
        return 2 * (1 - i) * i * t
    }

    function Vd(i, t) {
        return i * i * t
    }

    function ms(i, t, e, n) {
        return Dd(i, t) + Id(i, e) + Vd(i, n)
    }

    function Nd(i, t) {
        let e = 1 - i;
        return e * e * e * t
    }

    function Ud(i, t) {
        let e = 1 - i;
        return 3 * e * e * i * t
    }

    function Od(i, t) {
        return 3 * (1 - i) * i * i * t
    }

    function Pd(i, t) {
        return i * i * i * t
    }

    function ds(i, t, e, n, o) {
        return Nd(i, t) + Ud(i, e) + Od(i, n) + Pd(i, o)
    }
    var Is = class extends En {
            constructor(t = new at, e = new at, n = new at, o = new at) {
                super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = o
            }
            getPoint(t, e = new at) {
                let n = e,
                    o = this.v0,
                    r = this.v1,
                    s = this.v2,
                    a = this.v3;
                return n.set(ds(t, o.x, r.x, s.x, a.x), ds(t, o.y, r.y, s.y, a.y)), n
            }
            copy(t) {
                return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this
            }
            toJSON() {
                let t = super.toJSON();
                return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t
            }
            fromJSON(t) {
                return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this
            }
        },
        ap = class extends En {
            constructor(t = new D, e = new D, n = new D, o = new D) {
                super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = o
            }
            getPoint(t, e = new D) {
                let n = e,
                    o = this.v0,
                    r = this.v1,
                    s = this.v2,
                    a = this.v3;
                return n.set(ds(t, o.x, r.x, s.x, a.x), ds(t, o.y, r.y, s.y, a.y), ds(t, o.z, r.z, s.z, a.z)), n
            }
            copy(t) {
                return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this
            }
            toJSON() {
                let t = super.toJSON();
                return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t
            }
            fromJSON(t) {
                return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this
            }
        },
        Vs = class extends En {
            constructor(t = new at, e = new at) {
                super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = t, this.v2 = e
            }
            getPoint(t, e = new at) {
                let n = e;
                return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n
            }
            getPointAt(t, e) {
                return this.getPoint(t, e)
            }
            getTangent(t, e = new at) {
                return e.subVectors(this.v2, this.v1).normalize()
            }
            getTangentAt(t, e) {
                return this.getTangent(t, e)
            }
            copy(t) {
                return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this
            }
            toJSON() {
                let t = super.toJSON();
                return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t
            }
            fromJSON(t) {
                return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this
            }
        },
        pp = class extends En {
            constructor(t = new D, e = new D) {
                super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = t, this.v2 = e
            }
            getPoint(t, e = new D) {
                let n = e;
                return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n
            }
            getPointAt(t, e) {
                return this.getPoint(t, e)
            }
            getTangent(t, e = new D) {
                return e.subVectors(this.v2, this.v1).normalize()
            }
            getTangentAt(t, e) {
                return this.getTangent(t, e)
            }
            copy(t) {
                return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this
            }
            toJSON() {
                let t = super.toJSON();
                return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t
            }
            fromJSON(t) {
                return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this
            }
        },
        Ns = class extends En {
            constructor(t = new at, e = new at, n = new at) {
                super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n
            }
            getPoint(t, e = new at) {
                let n = e,
                    o = this.v0,
                    r = this.v1,
                    s = this.v2;
                return n.set(ms(t, o.x, r.x, s.x), ms(t, o.y, r.y, s.y)), n
            }
            copy(t) {
                return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this
            }
            toJSON() {
                let t = super.toJSON();
                return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t
            }
            fromJSON(t) {
                return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this
            }
        },
        fp = class extends En {
            constructor(t = new D, e = new D, n = new D) {
                super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n
            }
            getPoint(t, e = new D) {
                let n = e,
                    o = this.v0,
                    r = this.v1,
                    s = this.v2;
                return n.set(ms(t, o.x, r.x, s.x), ms(t, o.y, r.y, s.y), ms(t, o.z, r.z, s.z)), n
            }
            copy(t) {
                return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this
            }
            toJSON() {
                let t = super.toJSON();
                return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t
            }
            fromJSON(t) {
                return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this
            }
        },
        Us = class extends En {
            constructor(t = []) {
                super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = t
            }
            getPoint(t, e = new at) {
                let n = e,
                    o = this.points,
                    r = (o.length - 1) * t,
                    s = Math.floor(r),
                    a = r - s,
                    p = o[s === 0 ? s : s - 1],
                    f = o[s],
                    u = o[s > o.length - 2 ? o.length - 1 : s + 1],
                    l = o[s > o.length - 3 ? o.length - 1 : s + 2];
                return n.set(gh(a, p.x, f.x, u.x, l.x), gh(a, p.y, f.y, u.y, l.y)), n
            }
            copy(t) {
                super.copy(t), this.points = [];
                for (let e = 0, n = t.points.length; e < n; e++) {
                    let o = t.points[e];
                    this.points.push(o.clone())
                }
                return this
            }
            toJSON() {
                let t = super.toJSON();
                t.points = [];
                for (let e = 0, n = this.points.length; e < n; e++) {
                    let o = this.points[e];
                    t.points.push(o.toArray())
                }
                return t
            }
            fromJSON(t) {
                super.fromJSON(t), this.points = [];
                for (let e = 0, n = t.points.length; e < n; e++) {
                    let o = t.points[e];
                    this.points.push(new at().fromArray(o))
                }
                return this
            }
        },
        bh = Object.freeze({
            __proto__: null,
            ArcCurve: sp,
            CatmullRomCurve3: Mr,
            CubicBezierCurve: Is,
            CubicBezierCurve3: ap,
            EllipseCurve: Sr,
            LineCurve: Vs,
            LineCurve3: pp,
            QuadraticBezierCurve: Ns,
            QuadraticBezierCurve3: fp,
            SplineCurve: Us
        }),
        up = class extends En {
            constructor() {
                super(), this.type = "CurvePath", this.curves = [], this.autoClose = !1
            }
            add(t) {
                this.curves.push(t)
            }
            closePath() {
                let t = this.curves[0].getPoint(0),
                    e = this.curves[this.curves.length - 1].getPoint(1);
                if (!t.equals(e)) {
                    let n = t.isVector2 === !0 ? "LineCurve" : "LineCurve3";
                    this.curves.push(new bh[n](e, t))
                }
                return this
            }
            getPoint(t, e) {
                let n = t * this.getLength(),
                    o = this.getCurveLengths(),
                    r = 0;
                for (; r < o.length;) {
                    if (o[r] >= n) {
                        let s = o[r] - n,
                            a = this.curves[r],
                            p = a.getLength(),
                            f = p === 0 ? 0 : 1 - s / p;
                        return a.getPointAt(f, e)
                    }
                    r++
                }
                return null
            }
            getLength() {
                let t = this.getCurveLengths();
                return t[t.length - 1]
            }
            updateArcLengths() {
                this.needsUpdate = !0, this.cacheLengths = null, this.getCurveLengths()
            }
            getCurveLengths() {
                if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
                let t = [],
                    e = 0;
                for (let n = 0, o = this.curves.length; n < o; n++) e += this.curves[n].getLength(), t.push(e);
                return this.cacheLengths = t, t
            }
            getSpacedPoints(t = 40) {
                let e = [];
                for (let n = 0; n <= t; n++) e.push(this.getPoint(n / t));
                return this.autoClose && e.push(e[0]), e
            }
            getPoints(t = 12) {
                let e = [],
                    n;
                for (let o = 0, r = this.curves; o < r.length; o++) {
                    let s = r[o],
                        a = s.isEllipseCurve ? t * 2 : s.isLineCurve || s.isLineCurve3 ? 1 : s.isSplineCurve ? t * s.points.length : t,
                        p = s.getPoints(a);
                    for (let f = 0; f < p.length; f++) {
                        let u = p[f];
                        n && n.equals(u) || (e.push(u), n = u)
                    }
                }
                return this.autoClose && e.length > 1 && !e[e.length - 1].equals(e[0]) && e.push(e[0]), e
            }
            copy(t) {
                super.copy(t), this.curves = [];
                for (let e = 0, n = t.curves.length; e < n; e++) {
                    let o = t.curves[e];
                    this.curves.push(o.clone())
                }
                return this.autoClose = t.autoClose, this
            }
            toJSON() {
                let t = super.toJSON();
                t.autoClose = this.autoClose, t.curves = [];
                for (let e = 0, n = this.curves.length; e < n; e++) {
                    let o = this.curves[e];
                    t.curves.push(o.toJSON())
                }
                return t
            }
            fromJSON(t) {
                super.fromJSON(t), this.autoClose = t.autoClose, this.curves = [];
                for (let e = 0, n = t.curves.length; e < n; e++) {
                    let o = t.curves[e];
                    this.curves.push(new bh[o.type]().fromJSON(o))
                }
                return this
            }
        },
        Os = class extends up {
            constructor(t) {
                super(), this.type = "Path", this.currentPoint = new at, t && this.setFromPoints(t)
            }
            setFromPoints(t) {
                this.moveTo(t[0].x, t[0].y);
                for (let e = 1, n = t.length; e < n; e++) this.lineTo(t[e].x, t[e].y);
                return this
            }
            moveTo(t, e) {
                return this.currentPoint.set(t, e), this
            }
            lineTo(t, e) {
                let n = new Vs(this.currentPoint.clone(), new at(t, e));
                return this.curves.push(n), this.currentPoint.set(t, e), this
            }
            quadraticCurveTo(t, e, n, o) {
                let r = new Ns(this.currentPoint.clone(), new at(t, e), new at(n, o));
                return this.curves.push(r), this.currentPoint.set(n, o), this
            }
            bezierCurveTo(t, e, n, o, r, s) {
                let a = new Is(this.currentPoint.clone(), new at(t, e), new at(n, o), new at(r, s));
                return this.curves.push(a), this.currentPoint.set(r, s), this
            }
            splineThru(t) {
                let e = [this.currentPoint.clone()].concat(t),
                    n = new Us(e);
                return this.curves.push(n), this.currentPoint.copy(t[t.length - 1]), this
            }
            arc(t, e, n, o, r, s) {
                let a = this.currentPoint.x,
                    p = this.currentPoint.y;
                return this.absarc(t + a, e + p, n, o, r, s), this
            }
            absarc(t, e, n, o, r, s) {
                return this.absellipse(t, e, n, n, o, r, s), this
            }
            ellipse(t, e, n, o, r, s, a, p) {
                let f = this.currentPoint.x,
                    u = this.currentPoint.y;
                return this.absellipse(t + f, e + u, n, o, r, s, a, p), this
            }
            absellipse(t, e, n, o, r, s, a, p) {
                let f = new Sr(t, e, n, o, r, s, a, p);
                if (this.curves.length > 0) {
                    let l = f.getPoint(0);
                    l.equals(this.currentPoint) || this.lineTo(l.x, l.y)
                }
                this.curves.push(f);
                let u = f.getPoint(1);
                return this.currentPoint.copy(u), this
            }
            copy(t) {
                return super.copy(t), this.currentPoint.copy(t.currentPoint), this
            }
            toJSON() {
                let t = super.toJSON();
                return t.currentPoint = this.currentPoint.toArray(), t
            }
            fromJSON(t) {
                return super.fromJSON(t), this.currentPoint.fromArray(t.currentPoint), this
            }
        },
        Dr = class extends Os {
            constructor(t) {
                super(t), this.uuid = Mn(), this.type = "Shape", this.holes = []
            }
            getPointsHoles(t) {
                let e = [];
                for (let n = 0, o = this.holes.length; n < o; n++) e[n] = this.holes[n].getPoints(t);
                return e
            }
            extractPoints(t) {
                return {
                    shape: this.getPoints(t),
                    holes: this.getPointsHoles(t)
                }
            }
            copy(t) {
                super.copy(t), this.holes = [];
                for (let e = 0, n = t.holes.length; e < n; e++) {
                    let o = t.holes[e];
                    this.holes.push(o.clone())
                }
                return this
            }
            toJSON() {
                let t = super.toJSON();
                t.uuid = this.uuid, t.holes = [];
                for (let e = 0, n = this.holes.length; e < n; e++) {
                    let o = this.holes[e];
                    t.holes.push(o.toJSON())
                }
                return t
            }
            fromJSON(t) {
                super.fromJSON(t), this.uuid = t.uuid, this.holes = [];
                for (let e = 0, n = t.holes.length; e < n; e++) {
                    let o = t.holes[e];
                    this.holes.push(new Os().fromJSON(o))
                }
                return this
            }
        };

    function Bd(i, t, e = 2) {
        let n = t && t.length,
            o = n ? t[0] * e : i.length,
            r = u2(i, 0, o, e, !0),
            s = [];
        if (!r || r.next === r.prev) return s;
        let a, p, f;
        if (n && (r = $d(i, t, r, e)), i.length > 80 * e) {
            a = 1 / 0, p = 1 / 0;
            let u = -1 / 0,
                l = -1 / 0;
            for (let c = e; c < o; c += e) {
                let h = i[c],
                    y = i[c + 1];
                h < a && (a = h), y < p && (p = y), h > u && (u = h), y > l && (l = y)
            }
            f = Math.max(u - a, l - p), f = f !== 0 ? 32767 / f : 0
        }
        return Ps(r, s, e, a, p, f, 0), s
    }

    function u2(i, t, e, n, o) {
        let r;
        if (o === t3(i, t, e, n) > 0)
            for (let s = t; s < e; s += n) r = wh(s / n | 0, i[s], i[s + 1], r);
        else
            for (let s = e - n; s >= t; s -= n) r = wh(s / n | 0, i[s], i[s + 1], r);
        return r && Ir(r, r.next) && (ks(r), r = r.next), r
    }

    function Do(i, t) {
        if (!i) return i;
        t || (t = i);
        let e = i,
            n;
        do
            if (n = !1, !e.steiner && (Ir(e, e.next) || ve(e.prev, e, e.next) === 0)) {
                if (ks(e), e = t = e.prev, e === e.next) break;
                n = !0
            } else e = e.next; while (n || e !== t);
        return t
    }

    function Ps(i, t, e, n, o, r, s) {
        if (!i) return;
        !s && r && Qd(i, n, o, r);
        let a = i;
        for (; i.prev !== i.next;) {
            let p = i.prev,
                f = i.next;
            if (r ? Hd(i, n, o, r) : kd(i)) {
                t.push(p.i, i.i, f.i), ks(i), i = f.next, a = f.next;
                continue
            }
            if (i = f, i === a) {
                s ? s === 1 ? (i = Fd(Do(i), t), Ps(i, t, e, n, o, r, 2)) : s === 2 && zd(i, t, e, n, o, r) : Ps(Do(i), t, e, n, o, r, 1);
                break
            }
        }
    }

    function kd(i) {
        let t = i.prev,
            e = i,
            n = i.next;
        if (ve(t, e, n) >= 0) return !1;
        let o = t.x,
            r = e.x,
            s = n.x,
            a = t.y,
            p = e.y,
            f = n.y,
            u = Math.min(o, r, s),
            l = Math.min(a, p, f),
            c = Math.max(o, r, s),
            h = Math.max(a, p, f),
            y = n.next;
        for (; y !== t;) {
            if (y.x >= u && y.x <= c && y.y >= l && y.y <= h && ls(o, a, r, p, s, f, y.x, y.y) && ve(y.prev, y, y.next) >= 0) return !1;
            y = y.next
        }
        return !0
    }

    function Hd(i, t, e, n) {
        let o = i.prev,
            r = i,
            s = i.next;
        if (ve(o, r, s) >= 0) return !1;
        let a = o.x,
            p = r.x,
            f = s.x,
            u = o.y,
            l = r.y,
            c = s.y,
            h = Math.min(a, p, f),
            y = Math.min(u, l, c),
            g = Math.max(a, p, f),
            d = Math.max(u, l, c),
            m = Pu(h, y, t, e, n),
            x = Pu(g, d, t, e, n),
            E = i.prevZ,
            b = i.nextZ;
        for (; E && E.z >= m && b && b.z <= x;) {
            if (E.x >= h && E.x <= g && E.y >= y && E.y <= d && E !== o && E !== s && ls(a, u, p, l, f, c, E.x, E.y) && ve(E.prev, E, E.next) >= 0 || (E = E.prevZ, b.x >= h && b.x <= g && b.y >= y && b.y <= d && b !== o && b !== s && ls(a, u, p, l, f, c, b.x, b.y) && ve(b.prev, b, b.next) >= 0)) return !1;
            b = b.nextZ
        }
        for (; E && E.z >= m;) {
            if (E.x >= h && E.x <= g && E.y >= y && E.y <= d && E !== o && E !== s && ls(a, u, p, l, f, c, E.x, E.y) && ve(E.prev, E, E.next) >= 0) return !1;
            E = E.prevZ
        }
        for (; b && b.z <= x;) {
            if (b.x >= h && b.x <= g && b.y >= y && b.y <= d && b !== o && b !== s && ls(a, u, p, l, f, c, b.x, b.y) && ve(b.prev, b, b.next) >= 0) return !1;
            b = b.nextZ
        }
        return !0
    }

    function Fd(i, t) {
        let e = i;
        do {
            let n = e.prev,
                o = e.next.next;
            !Ir(n, o) && c2(n, e, e.next, o) && Bs(n, o) && Bs(o, n) && (t.push(n.i, e.i, o.i), ks(e), ks(e.next), e = i = o), e = e.next
        } while (e !== i);
        return Do(e)
    }

    function zd(i, t, e, n, o, r) {
        let s = i;
        do {
            let a = s.next.next;
            for (; a !== s.prev;) {
                if (s.i !== a.i && jd(s, a)) {
                    let p = h2(s, a);
                    s = Do(s, s.next), p = Do(p, p.next), Ps(s, t, e, n, o, r, 0), Ps(p, t, e, n, o, r, 0);
                    return
                }
                a = a.next
            }
            s = s.next
        } while (s !== i)
    }

    function $d(i, t, e, n) {
        let o = [];
        for (let r = 0, s = t.length; r < s; r++) {
            let a = t[r] * n,
                p = r < s - 1 ? t[r + 1] * n : i.length,
                f = u2(i, a, p, n, !1);
            f === f.next && (f.steiner = !0), o.push(Yd(f))
        }
        o.sort(Wd);
        for (let r = 0; r < o.length; r++) e = Gd(o[r], e);
        return e
    }

    function Wd(i, t) {
        let e = i.x - t.x;
        if (e === 0 && (e = i.y - t.y, e === 0)) {
            let n = (i.next.y - i.y) / (i.next.x - i.x),
                o = (t.next.y - t.y) / (t.next.x - t.x);
            e = n - o
        }
        return e
    }

    function Gd(i, t) {
        let e = Zd(i, t);
        if (!e) return t;
        let n = h2(e, i);
        return Do(n, n.next), Do(e, e.next)
    }

    function Zd(i, t) {
        let e = t,
            n = i.x,
            o = i.y,
            r = -1 / 0,
            s;
        if (Ir(i, e)) return e;
        do {
            if (Ir(i, e.next)) return e.next;
            if (o <= e.y && o >= e.next.y && e.next.y !== e.y) {
                let l = e.x + (o - e.y) * (e.next.x - e.x) / (e.next.y - e.y);
                if (l <= n && l > r && (r = l, s = e.x < e.next.x ? e : e.next, l === n)) return s
            }
            e = e.next
        } while (e !== t);
        if (!s) return null;
        let a = s,
            p = s.x,
            f = s.y,
            u = 1 / 0;
        e = s;
        do {
            if (n >= e.x && e.x >= p && n !== e.x && l2(o < f ? n : r, o, p, f, o < f ? r : n, o, e.x, e.y)) {
                let l = Math.abs(o - e.y) / (n - e.x);
                Bs(e, i) && (l < u || l === u && (e.x > s.x || e.x === s.x && qd(s, e))) && (s = e, u = l)
            }
            e = e.next
        } while (e !== a);
        return s
    }

    function qd(i, t) {
        return ve(i.prev, i, t.prev) < 0 && ve(t.next, i, i.next) < 0
    }

    function Qd(i, t, e, n) {
        let o = i;
        do o.z === 0 && (o.z = Pu(o.x, o.y, t, e, n)), o.prevZ = o.prev, o.nextZ = o.next, o = o.next; while (o !== i);
        o.prevZ.nextZ = null, o.prevZ = null, Xd(o)
    }

    function Xd(i) {
        let t, e = 1;
        do {
            let n = i,
                o;
            i = null;
            let r = null;
            for (t = 0; n;) {
                t++;
                let s = n,
                    a = 0;
                for (let f = 0; f < e && (a++, s = s.nextZ, !!s); f++);
                let p = e;
                for (; a > 0 || p > 0 && s;) a !== 0 && (p === 0 || !s || n.z <= s.z) ? (o = n, n = n.nextZ, a--) : (o = s, s = s.nextZ, p--), r ? r.nextZ = o : i = o, o.prevZ = r, r = o;
                n = s
            }
            r.nextZ = null, e *= 2
        } while (t > 1);
        return i
    }

    function Pu(i, t, e, n, o) {
        return i = (i - e) * o | 0, t = (t - n) * o | 0, i = (i | i << 8) & 16711935, i = (i | i << 4) & 252645135, i = (i | i << 2) & 858993459, i = (i | i << 1) & 1431655765, t = (t | t << 8) & 16711935, t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765, i | t << 1
    }

    function Yd(i) {
        let t = i,
            e = i;
        do(t.x < e.x || t.x === e.x && t.y < e.y) && (e = t), t = t.next; while (t !== i);
        return e
    }

    function l2(i, t, e, n, o, r, s, a) {
        return (o - s) * (t - a) >= (i - s) * (r - a) && (i - s) * (n - a) >= (e - s) * (t - a) && (e - s) * (r - a) >= (o - s) * (n - a)
    }

    function ls(i, t, e, n, o, r, s, a) {
        return !(i === s && t === a) && l2(i, t, e, n, o, r, s, a)
    }

    function jd(i, t) {
        return i.next.i !== t.i && i.prev.i !== t.i && !Jd(i, t) && (Bs(i, t) && Bs(t, i) && Kd(i, t) && (ve(i.prev, i, t.prev) || ve(i, t.prev, t)) || Ir(i, t) && ve(i.prev, i, i.next) > 0 && ve(t.prev, t, t.next) > 0)
    }

    function ve(i, t, e) {
        return (t.y - i.y) * (e.x - t.x) - (t.x - i.x) * (e.y - t.y)
    }

    function Ir(i, t) {
        return i.x === t.x && i.y === t.y
    }

    function c2(i, t, e, n) {
        let o = Za(ve(i, t, e)),
            r = Za(ve(i, t, n)),
            s = Za(ve(e, n, i)),
            a = Za(ve(e, n, t));
        return !!(o !== r && s !== a || o === 0 && Ga(i, e, t) || r === 0 && Ga(i, n, t) || s === 0 && Ga(e, i, n) || a === 0 && Ga(e, t, n))
    }

    function Ga(i, t, e) {
        return t.x <= Math.max(i.x, e.x) && t.x >= Math.min(i.x, e.x) && t.y <= Math.max(i.y, e.y) && t.y >= Math.min(i.y, e.y)
    }

    function Za(i) {
        return i > 0 ? 1 : i < 0 ? -1 : 0
    }

    function Jd(i, t) {
        let e = i;
        do {
            if (e.i !== i.i && e.next.i !== i.i && e.i !== t.i && e.next.i !== t.i && c2(e, e.next, i, t)) return !0;
            e = e.next
        } while (e !== i);
        return !1
    }

    function Bs(i, t) {
        return ve(i.prev, i, i.next) < 0 ? ve(i, t, i.next) >= 0 && ve(i, i.prev, t) >= 0 : ve(i, t, i.prev) < 0 || ve(i, i.next, t) < 0
    }

    function Kd(i, t) {
        let e = i,
            n = !1,
            o = (i.x + t.x) / 2,
            r = (i.y + t.y) / 2;
        do e.y > r != e.next.y > r && e.next.y !== e.y && o < (e.next.x - e.x) * (r - e.y) / (e.next.y - e.y) + e.x && (n = !n), e = e.next; while (e !== i);
        return n
    }

    function h2(i, t) {
        let e = Bu(i.i, i.x, i.y),
            n = Bu(t.i, t.x, t.y),
            o = i.next,
            r = t.prev;
        return i.next = t, t.prev = i, e.next = o, o.prev = e, n.next = e, e.prev = n, r.next = n, n.prev = r, n
    }

    function wh(i, t, e, n) {
        let o = Bu(i, t, e);
        return n ? (o.next = n.next, o.prev = n, n.next.prev = o, n.next = o) : (o.prev = o, o.next = o), o
    }

    function ks(i) {
        i.next.prev = i.prev, i.prev.next = i.next, i.prevZ && (i.prevZ.nextZ = i.nextZ), i.nextZ && (i.nextZ.prevZ = i.prevZ)
    }

    function Bu(i, t, e) {
        return {
            i,
            x: t,
            y: e,
            prev: null,
            next: null,
            z: 0,
            prevZ: null,
            nextZ: null,
            steiner: !1
        }
    }

    function t3(i, t, e, n) {
        let o = 0;
        for (let r = t, s = e - n; r < e; r += n) o += (i[s] - i[r]) * (i[r + 1] + i[s + 1]), s = r;
        return o
    }
    var ku = class {
            static triangulate(t, e, n = 2) {
                return Bd(t, e, n)
            }
        },
        yr = class i {
            static area(t) {
                let e = t.length,
                    n = 0;
                for (let o = e - 1, r = 0; r < e; o = r++) n += t[o].x * t[r].y - t[r].x * t[o].y;
                return n * .5
            }
            static isClockWise(t) {
                return i.area(t) < 0
            }
            static triangulateShape(t, e) {
                let n = [],
                    o = [],
                    r = [];
                Eh(t), xh(n, t);
                let s = t.length;
                e.forEach(Eh);
                for (let p = 0; p < e.length; p++) o.push(s), s += e[p].length, xh(n, e[p]);
                let a = ku.triangulate(n, o);
                for (let p = 0; p < a.length; p += 3) r.push(a.slice(p, p + 3));
                return r
            }
        };

    function Eh(i) {
        let t = i.length;
        t > 2 && i[t - 1].equals(i[0]) && i.pop()
    }

    function xh(i, t) {
        for (let e = 0; e < t.length; e++) i.push(t[e].x), i.push(t[e].y)
    }
    var Ci = class i extends rp {
            constructor(t = 1, e = 0) {
                let n = (1 + Math.sqrt(5)) / 2,
                    o = [-1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, 0, 0, -1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, n, 0, -1, n, 0, 1, -n, 0, -1, -n, 0, 1],
                    r = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
                super(o, r, t, e), this.type = "IcosahedronGeometry", this.parameters = {
                    radius: t,
                    detail: e
                }
            }
            static fromJSON(t) {
                return new i(t.radius, t.detail)
            }
        },
        Hs = class i extends xe {
            constructor(t = [new at(0, -.5), new at(.5, 0), new at(0, .5)], e = 12, n = 0, o = Math.PI * 2) {
                super(), this.type = "LatheGeometry", this.parameters = {
                    points: t,
                    segments: e,
                    phiStart: n,
                    phiLength: o
                }, e = Math.floor(e), o = Qt(o, 0, Math.PI * 2);
                let r = [],
                    s = [],
                    a = [],
                    p = [],
                    f = [],
                    u = 1 / e,
                    l = new D,
                    c = new at,
                    h = new D,
                    y = new D,
                    g = new D,
                    d = 0,
                    m = 0;
                for (let x = 0; x <= t.length - 1; x++) switch (x) {
                    case 0:
                        d = t[x + 1].x - t[x].x, m = t[x + 1].y - t[x].y, h.x = m * 1, h.y = -d, h.z = m * 0, g.copy(h), h.normalize(), p.push(h.x, h.y, h.z);
                        break;
                    case t.length - 1:
                        p.push(g.x, g.y, g.z);
                        break;
                    default:
                        d = t[x + 1].x - t[x].x, m = t[x + 1].y - t[x].y, h.x = m * 1, h.y = -d, h.z = m * 0, y.copy(h), h.x += g.x, h.y += g.y, h.z += g.z, h.normalize(), p.push(h.x, h.y, h.z), g.copy(y)
                }
                for (let x = 0; x <= e; x++) {
                    let E = n + x * u * o,
                        b = Math.sin(E),
                        S = Math.cos(E);
                    for (let v = 0; v <= t.length - 1; v++) {
                        l.x = t[v].x * b, l.y = t[v].y, l.z = t[v].x * S, s.push(l.x, l.y, l.z), c.x = x / e, c.y = v / (t.length - 1), a.push(c.x, c.y);
                        let L = p[3 * v + 0] * b,
                            I = p[3 * v + 1],
                            C = p[3 * v + 0] * S;
                        f.push(L, I, C)
                    }
                }
                for (let x = 0; x < e; x++)
                    for (let E = 0; E < t.length - 1; E++) {
                        let b = E + x * t.length,
                            S = b,
                            v = b + t.length,
                            L = b + t.length + 1,
                            I = b + 1;
                        r.push(S, v, I), r.push(L, I, v)
                    }
                this.setIndex(r), this.setAttribute("position", new Jt(s, 3)), this.setAttribute("uv", new Jt(a, 2)), this.setAttribute("normal", new Jt(f, 3))
            }
            copy(t) {
                return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
            }
            static fromJSON(t) {
                return new i(t.points, t.segments, t.phiStart, t.phiLength)
            }
        };
    var ni = class i extends xe {
        constructor(t = 1, e = 1, n = 1, o = 1) {
            super(), this.type = "PlaneGeometry", this.parameters = {
                width: t,
                height: e,
                widthSegments: n,
                heightSegments: o
            };
            let r = t / 2,
                s = e / 2,
                a = Math.floor(n),
                p = Math.floor(o),
                f = a + 1,
                u = p + 1,
                l = t / a,
                c = e / p,
                h = [],
                y = [],
                g = [],
                d = [];
            for (let m = 0; m < u; m++) {
                let x = m * c - s;
                for (let E = 0; E < f; E++) {
                    let b = E * l - r;
                    y.push(b, -x, 0), g.push(0, 0, 1), d.push(E / a), d.push(1 - m / p)
                }
            }
            for (let m = 0; m < p; m++)
                for (let x = 0; x < a; x++) {
                    let E = x + f * m,
                        b = x + f * (m + 1),
                        S = x + 1 + f * (m + 1),
                        v = x + 1 + f * m;
                    h.push(E, b, v), h.push(b, S, v)
                }
            this.setIndex(h), this.setAttribute("position", new Jt(y, 3)), this.setAttribute("normal", new Jt(g, 3)), this.setAttribute("uv", new Jt(d, 2))
        }
        copy(t) {
            return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
        }
        static fromJSON(t) {
            return new i(t.width, t.height, t.widthSegments, t.heightSegments)
        }
    };
    var Fs = class i extends xe {
        constructor(t = new Dr([new at(0, .5), new at(-.5, -.5), new at(.5, -.5)]), e = 12) {
            super(), this.type = "ShapeGeometry", this.parameters = {
                shapes: t,
                curveSegments: e
            };
            let n = [],
                o = [],
                r = [],
                s = [],
                a = 0,
                p = 0;
            if (Array.isArray(t) === !1) f(t);
            else
                for (let u = 0; u < t.length; u++) f(t[u]), this.addGroup(a, p, u), a += p, p = 0;
            this.setIndex(n), this.setAttribute("position", new Jt(o, 3)), this.setAttribute("normal", new Jt(r, 3)), this.setAttribute("uv", new Jt(s, 2));

            function f(u) {
                let l = o.length / 3,
                    c = u.extractPoints(e),
                    h = c.shape,
                    y = c.holes;
                yr.isClockWise(h) === !1 && (h = h.reverse());
                for (let d = 0, m = y.length; d < m; d++) {
                    let x = y[d];
                    yr.isClockWise(x) === !0 && (y[d] = x.reverse())
                }
                let g = yr.triangulateShape(h, y);
                for (let d = 0, m = y.length; d < m; d++) {
                    let x = y[d];
                    h = h.concat(x)
                }
                for (let d = 0, m = h.length; d < m; d++) {
                    let x = h[d];
                    o.push(x.x, x.y, 0), r.push(0, 0, 1), s.push(x.x, x.y)
                }
                for (let d = 0, m = g.length; d < m; d++) {
                    let x = g[d],
                        E = x[0] + l,
                        b = x[1] + l,
                        S = x[2] + l;
                    n.push(E, b, S), p += 3
                }
            }
        }
        copy(t) {
            return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
        }
        toJSON() {
            let t = super.toJSON(),
                e = this.parameters.shapes;
            return e3(e, t)
        }
        static fromJSON(t, e) {
            let n = [];
            for (let o = 0, r = t.shapes.length; o < r; o++) {
                let s = e[t.shapes[o]];
                n.push(s)
            }
            return new i(n, t.curveSegments)
        }
    };

    function e3(i, t) {
        if (t.shapes = [], Array.isArray(i))
            for (let e = 0, n = i.length; e < n; e++) {
                let o = i[e];
                t.shapes.push(o.uuid)
            } else t.shapes.push(i.uuid);
        return t
    }
    var Yi = class i extends xe {
        constructor(t = 1, e = 32, n = 16, o = 0, r = Math.PI * 2, s = 0, a = Math.PI) {
            super(), this.type = "SphereGeometry", this.parameters = {
                radius: t,
                widthSegments: e,
                heightSegments: n,
                phiStart: o,
                phiLength: r,
                thetaStart: s,
                thetaLength: a
            }, e = Math.max(3, Math.floor(e)), n = Math.max(2, Math.floor(n));
            let p = Math.min(s + a, Math.PI),
                f = 0,
                u = [],
                l = new D,
                c = new D,
                h = [],
                y = [],
                g = [],
                d = [];
            for (let m = 0; m <= n; m++) {
                let x = [],
                    E = m / n,
                    b = 0;
                m === 0 && s === 0 ? b = .5 / e : m === n && p === Math.PI && (b = -.5 / e);
                for (let S = 0; S <= e; S++) {
                    let v = S / e;
                    l.x = -t * Math.cos(o + v * r) * Math.sin(s + E * a), l.y = t * Math.cos(s + E * a), l.z = t * Math.sin(o + v * r) * Math.sin(s + E * a), y.push(l.x, l.y, l.z), c.copy(l).normalize(), g.push(c.x, c.y, c.z), d.push(v + b, 1 - E), x.push(f++)
                }
                u.push(x)
            }
            for (let m = 0; m < n; m++)
                for (let x = 0; x < e; x++) {
                    let E = u[m][x + 1],
                        b = u[m][x],
                        S = u[m + 1][x],
                        v = u[m + 1][x + 1];
                    (m !== 0 || s > 0) && h.push(E, b, v), (m !== n - 1 || p < Math.PI) && h.push(b, S, v)
                }
            this.setIndex(h), this.setAttribute("position", new Jt(y, 3)), this.setAttribute("normal", new Jt(g, 3)), this.setAttribute("uv", new Jt(d, 2))
        }
        copy(t) {
            return super.copy(t), this.parameters = Object.assign({}, t.parameters), this
        }
        static fromJSON(t) {
            return new i(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength)
        }
    };
    var zs = class extends we {
            constructor(t) {
                super(t), this.isRawShaderMaterial = !0, this.type = "RawShaderMaterial"
            }
        },
        Ne = class extends un {
            constructor(t) {
                super(), this.isMeshStandardMaterial = !0, this.type = "MeshStandardMaterial", this.defines = {
                    STANDARD: ""
                }, this.color = new yt(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new yt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = rl, this.normalScale = new at(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Je, this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t)
            }
            copy(t) {
                return super.copy(t), this.defines = {
                    STANDARD: ""
                }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this
            }
        },
        ln = class extends Ne {
            constructor(t) {
                super(), this.isMeshPhysicalMaterial = !0, this.defines = {
                    STANDARD: "",
                    PHYSICAL: ""
                }, this.type = "MeshPhysicalMaterial", this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new at(1, 1), this.clearcoatNormalMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", {
                    get: function() {
                        return Qt(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1)
                    },
                    set: function(e) {
                        this.ior = (1 + .4 * e) / (1 - .4 * e)
                    }
                }), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessRange = [100, 400], this.iridescenceThicknessMap = null, this.sheenColor = new yt(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new yt(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new yt(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._dispersion = 0, this._iridescence = 0, this._sheen = 0, this._transmission = 0, this.setValues(t)
            }
            get anisotropy() {
                return this._anisotropy
            }
            set anisotropy(t) {
                this._anisotropy > 0 != t > 0 && this.version++, this._anisotropy = t
            }
            get clearcoat() {
                return this._clearcoat
            }
            set clearcoat(t) {
                this._clearcoat > 0 != t > 0 && this.version++, this._clearcoat = t
            }
            get iridescence() {
                return this._iridescence
            }
            set iridescence(t) {
                this._iridescence > 0 != t > 0 && this.version++, this._iridescence = t
            }
            get dispersion() {
                return this._dispersion
            }
            set dispersion(t) {
                this._dispersion > 0 != t > 0 && this.version++, this._dispersion = t
            }
            get sheen() {
                return this._sheen
            }
            set sheen(t) {
                this._sheen > 0 != t > 0 && this.version++, this._sheen = t
            }
            get transmission() {
                return this._transmission
            }
            set transmission(t) {
                this._transmission > 0 != t > 0 && this.version++, this._transmission = t
            }
            copy(t) {
                return super.copy(t), this.defines = {
                    STANDARD: "",
                    PHYSICAL: ""
                }, this.anisotropy = t.anisotropy, this.anisotropyRotation = t.anisotropyRotation, this.anisotropyMap = t.anisotropyMap, this.clearcoat = t.clearcoat, this.clearcoatMap = t.clearcoatMap, this.clearcoatRoughness = t.clearcoatRoughness, this.clearcoatRoughnessMap = t.clearcoatRoughnessMap, this.clearcoatNormalMap = t.clearcoatNormalMap, this.clearcoatNormalScale.copy(t.clearcoatNormalScale), this.dispersion = t.dispersion, this.ior = t.ior, this.iridescence = t.iridescence, this.iridescenceMap = t.iridescenceMap, this.iridescenceIOR = t.iridescenceIOR, this.iridescenceThicknessRange = [...t.iridescenceThicknessRange], this.iridescenceThicknessMap = t.iridescenceThicknessMap, this.sheen = t.sheen, this.sheenColor.copy(t.sheenColor), this.sheenColorMap = t.sheenColorMap, this.sheenRoughness = t.sheenRoughness, this.sheenRoughnessMap = t.sheenRoughnessMap, this.transmission = t.transmission, this.transmissionMap = t.transmissionMap, this.thickness = t.thickness, this.thicknessMap = t.thicknessMap, this.attenuationDistance = t.attenuationDistance, this.attenuationColor.copy(t.attenuationColor), this.specularIntensity = t.specularIntensity, this.specularIntensityMap = t.specularIntensityMap, this.specularColor.copy(t.specularColor), this.specularColorMap = t.specularColorMap, this
            }
        };
    var lp = class extends un {
            constructor(t) {
                super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = jh, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(t)
            }
            copy(t) {
                return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this
            }
        },
        cp = class extends un {
            constructor(t) {
                super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t)
            }
            copy(t) {
                return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this
            }
        };

    function qa(i, t) {
        return !i || i.constructor === t ? i : typeof t.BYTES_PER_ELEMENT == "number" ? new t(i) : Array.prototype.slice.call(i)
    }

    function n3(i) {
        return ArrayBuffer.isView(i) && !(i instanceof DataView)
    }

    function i3(i) {
        function t(o, r) {
            return i[o] - i[r]
        }
        let e = i.length,
            n = new Array(e);
        for (let o = 0; o !== e; ++o) n[o] = o;
        return n.sort(t), n
    }

    function Th(i, t, e) {
        let n = i.length,
            o = new i.constructor(n);
        for (let r = 0, s = 0; s !== n; ++r) {
            let a = e[r] * t;
            for (let p = 0; p !== t; ++p) o[s++] = i[a + p]
        }
        return o
    }

    function m2(i, t, e, n) {
        let o = 1,
            r = i[0];
        for (; r !== void 0 && r[n] === void 0;) r = i[o++];
        if (r === void 0) return;
        let s = r[n];
        if (s !== void 0)
            if (Array.isArray(s))
                do s = r[n], s !== void 0 && (t.push(r.time), e.push(...s)), r = i[o++]; while (r !== void 0);
            else if (s.toArray !== void 0)
            do s = r[n], s !== void 0 && (t.push(r.time), s.toArray(e, e.length)), r = i[o++]; while (r !== void 0);
        else
            do s = r[n], s !== void 0 && (t.push(r.time), e.push(s)), r = i[o++]; while (r !== void 0)
    }
    var Ri = class {
            constructor(t, e, n, o) {
                this.parameterPositions = t, this._cachedIndex = 0, this.resultBuffer = o !== void 0 ? o : new e.constructor(n), this.sampleValues = e, this.valueSize = n, this.settings = null, this.DefaultSettings_ = {}
            }
            evaluate(t) {
                let e = this.parameterPositions,
                    n = this._cachedIndex,
                    o = e[n],
                    r = e[n - 1];
                t: {
                    e: {
                        let s;n: {
                            i: if (!(t < o)) {
                                for (let a = n + 2;;) {
                                    if (o === void 0) {
                                        if (t < r) break i;
                                        return n = e.length, this._cachedIndex = n, this.copySampleValue_(n - 1)
                                    }
                                    if (n === a) break;
                                    if (r = o, o = e[++n], t < o) break e
                                }
                                s = e.length;
                                break n
                            }if (!(t >= r)) {
                                let a = e[1];
                                t < a && (n = 2, r = a);
                                for (let p = n - 2;;) {
                                    if (r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
                                    if (n === p) break;
                                    if (o = r, r = e[--n - 1], t >= r) break e
                                }
                                s = n, n = 0;
                                break n
                            }
                            break t
                        }
                        for (; n < s;) {
                            let a = n + s >>> 1;
                            t < e[a] ? s = a : n = a + 1
                        }
                        if (o = e[n], r = e[n - 1], r === void 0) return this._cachedIndex = 0,
                        this.copySampleValue_(0);
                        if (o === void 0) return n = e.length,
                        this._cachedIndex = n,
                        this.copySampleValue_(n - 1)
                    }
                    this._cachedIndex = n,
                    this.intervalChanged_(n, r, o)
                }
                return this.interpolate_(n, r, t, o)
            }
            getSettings_() {
                return this.settings || this.DefaultSettings_
            }
            copySampleValue_(t) {
                let e = this.resultBuffer,
                    n = this.sampleValues,
                    o = this.valueSize,
                    r = t * o;
                for (let s = 0; s !== o; ++s) e[s] = n[r + s];
                return e
            }
            interpolate_() {
                throw new Error("call to abstract method")
            }
            intervalChanged_() {}
        },
        hp = class extends Ri {
            constructor(t, e, n, o) {
                super(t, e, n, o), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
                    endingStart: wo,
                    endingEnd: wo
                }
            }
            intervalChanged_(t, e, n) {
                let o = this.parameterPositions,
                    r = t - 2,
                    s = t + 1,
                    a = o[r],
                    p = o[s];
                if (a === void 0) switch (this.getSettings_().endingStart) {
                    case Eo:
                        r = t, a = 2 * e - n;
                        break;
                    case ys:
                        r = o.length - 2, a = e + o[r] - o[r + 1];
                        break;
                    default:
                        r = t, a = n
                }
                if (p === void 0) switch (this.getSettings_().endingEnd) {
                    case Eo:
                        s = t, p = 2 * n - e;
                        break;
                    case ys:
                        s = 1, p = n + o[1] - o[0];
                        break;
                    default:
                        s = t - 1, p = e
                }
                let f = (n - e) * .5,
                    u = this.valueSize;
                this._weightPrev = f / (e - a), this._weightNext = f / (p - n), this._offsetPrev = r * u, this._offsetNext = s * u
            }
            interpolate_(t, e, n, o) {
                let r = this.resultBuffer,
                    s = this.sampleValues,
                    a = this.valueSize,
                    p = t * a,
                    f = p - a,
                    u = this._offsetPrev,
                    l = this._offsetNext,
                    c = this._weightPrev,
                    h = this._weightNext,
                    y = (n - e) / (o - e),
                    g = y * y,
                    d = g * y,
                    m = -c * d + 2 * c * g - c * y,
                    x = (1 + c) * d + (-1.5 - 2 * c) * g + (-.5 + c) * y + 1,
                    E = (-1 - h) * d + (1.5 + h) * g + .5 * y,
                    b = h * d - h * g;
                for (let S = 0; S !== a; ++S) r[S] = m * s[u + S] + x * s[f + S] + E * s[p + S] + b * s[l + S];
                return r
            }
        },
        $s = class extends Ri {
            constructor(t, e, n, o) {
                super(t, e, n, o)
            }
            interpolate_(t, e, n, o) {
                let r = this.resultBuffer,
                    s = this.sampleValues,
                    a = this.valueSize,
                    p = t * a,
                    f = p - a,
                    u = (n - e) / (o - e),
                    l = 1 - u;
                for (let c = 0; c !== a; ++c) r[c] = s[f + c] * l + s[p + c] * u;
                return r
            }
        },
        mp = class extends Ri {
            constructor(t, e, n, o) {
                super(t, e, n, o)
            }
            interpolate_(t) {
                return this.copySampleValue_(t - 1)
            }
        },
        cn = class {
            constructor(t, e, n, o) {
                if (t === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
                if (e === void 0 || e.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t);
                this.name = t, this.times = qa(e, this.TimeBufferType), this.values = qa(n, this.ValueBufferType), this.setInterpolation(o || this.DefaultInterpolation)
            }
            static toJSON(t) {
                let e = t.constructor,
                    n;
                if (e.toJSON !== this.toJSON) n = e.toJSON(t);
                else {
                    n = {
                        name: t.name,
                        times: qa(t.times, Array),
                        values: qa(t.values, Array)
                    };
                    let o = t.getInterpolation();
                    o !== t.DefaultInterpolation && (n.interpolation = o)
                }
                return n.type = t.ValueTypeName, n
            }
            InterpolantFactoryMethodDiscrete(t) {
                return new mp(this.times, this.values, this.getValueSize(), t)
            }
            InterpolantFactoryMethodLinear(t) {
                return new $s(this.times, this.values, this.getValueSize(), t)
            }
            InterpolantFactoryMethodSmooth(t) {
                return new hp(this.times, this.values, this.getValueSize(), t)
            }
            setInterpolation(t) {
                let e;
                switch (t) {
                    case _o:
                        e = this.InterpolantFactoryMethodDiscrete;
                        break;
                    case Ao:
                        e = this.InterpolantFactoryMethodLinear;
                        break;
                    case Qa:
                        e = this.InterpolantFactoryMethodSmooth;
                        break
                }
                if (e === void 0) {
                    let n = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
                    if (this.createInterpolant === void 0)
                        if (t !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
                        else throw new Error(n);
                    return console.warn("THREE.KeyframeTrack:", n), this
                }
                return this.createInterpolant = e, this
            }
            getInterpolation() {
                switch (this.createInterpolant) {
                    case this.InterpolantFactoryMethodDiscrete:
                        return _o;
                    case this.InterpolantFactoryMethodLinear:
                        return Ao;
                    case this.InterpolantFactoryMethodSmooth:
                        return Qa
                }
            }
            getValueSize() {
                return this.values.length / this.times.length
            }
            shift(t) {
                if (t !== 0) {
                    let e = this.times;
                    for (let n = 0, o = e.length; n !== o; ++n) e[n] += t
                }
                return this
            }
            scale(t) {
                if (t !== 1) {
                    let e = this.times;
                    for (let n = 0, o = e.length; n !== o; ++n) e[n] *= t
                }
                return this
            }
            trim(t, e) {
                let n = this.times,
                    o = n.length,
                    r = 0,
                    s = o - 1;
                for (; r !== o && n[r] < t;) ++r;
                for (; s !== -1 && n[s] > e;) --s;
                if (++s, r !== 0 || s !== o) {
                    r >= s && (s = Math.max(s, 1), r = s - 1);
                    let a = this.getValueSize();
                    this.times = n.slice(r, s), this.values = this.values.slice(r * a, s * a)
                }
                return this
            }
            validate() {
                let t = !0,
                    e = this.getValueSize();
                e - Math.floor(e) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), t = !1);
                let n = this.times,
                    o = this.values,
                    r = n.length;
                r === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), t = !1);
                let s = null;
                for (let a = 0; a !== r; a++) {
                    let p = n[a];
                    if (typeof p == "number" && isNaN(p)) {
                        console.error("THREE.KeyframeTrack: Time is not a valid number.", this, a, p), t = !1;
                        break
                    }
                    if (s !== null && s > p) {
                        console.error("THREE.KeyframeTrack: Out of order keys.", this, a, p, s), t = !1;
                        break
                    }
                    s = p
                }
                if (o !== void 0 && n3(o))
                    for (let a = 0, p = o.length; a !== p; ++a) {
                        let f = o[a];
                        if (isNaN(f)) {
                            console.error("THREE.KeyframeTrack: Value is not a valid number.", this, a, f), t = !1;
                            break
                        }
                    }
                return t
            }
            optimize() {
                let t = this.times.slice(),
                    e = this.values.slice(),
                    n = this.getValueSize(),
                    o = this.getInterpolation() === Qa,
                    r = t.length - 1,
                    s = 1;
                for (let a = 1; a < r; ++a) {
                    let p = !1,
                        f = t[a],
                        u = t[a + 1];
                    if (f !== u && (a !== 1 || f !== t[0]))
                        if (o) p = !0;
                        else {
                            let l = a * n,
                                c = l - n,
                                h = l + n;
                            for (let y = 0; y !== n; ++y) {
                                let g = e[l + y];
                                if (g !== e[c + y] || g !== e[h + y]) {
                                    p = !0;
                                    break
                                }
                            }
                        } if (p) {
                        if (a !== s) {
                            t[s] = t[a];
                            let l = a * n,
                                c = s * n;
                            for (let h = 0; h !== n; ++h) e[c + h] = e[l + h]
                        }++s
                    }
                }
                if (r > 0) {
                    t[s] = t[r];
                    for (let a = r * n, p = s * n, f = 0; f !== n; ++f) e[p + f] = e[a + f];
                    ++s
                }
                return s !== t.length ? (this.times = t.slice(0, s), this.values = e.slice(0, s * n)) : (this.times = t, this.values = e), this
            }
            clone() {
                let t = this.times.slice(),
                    e = this.values.slice(),
                    n = this.constructor,
                    o = new n(this.name, t, e);
                return o.createInterpolant = this.createInterpolant, o
            }
        };
    cn.prototype.ValueTypeName = "";
    cn.prototype.TimeBufferType = Float32Array;
    cn.prototype.ValueBufferType = Float32Array;
    cn.prototype.DefaultInterpolation = Ao;
    var vi = class extends cn {
        constructor(t, e, n) {
            super(t, e, n)
        }
    };
    vi.prototype.ValueTypeName = "bool";
    vi.prototype.ValueBufferType = Array;
    vi.prototype.DefaultInterpolation = _o;
    vi.prototype.InterpolantFactoryMethodLinear = void 0;
    vi.prototype.InterpolantFactoryMethodSmooth = void 0;
    var Ws = class extends cn {
        constructor(t, e, n, o) {
            super(t, e, n, o)
        }
    };
    Ws.prototype.ValueTypeName = "color";
    var ii = class extends cn {
        constructor(t, e, n, o) {
            super(t, e, n, o)
        }
    };
    ii.prototype.ValueTypeName = "number";
    var dp = class extends Ri {
            constructor(t, e, n, o) {
                super(t, e, n, o)
            }
            interpolate_(t, e, n, o) {
                let r = this.resultBuffer,
                    s = this.sampleValues,
                    a = this.valueSize,
                    p = (n - e) / (o - e),
                    f = t * a;
                for (let u = f + a; f !== u; f += 4) ze.slerpFlat(r, 0, s, f - a, s, f, p);
                return r
            }
        },
        oi = class extends cn {
            constructor(t, e, n, o) {
                super(t, e, n, o)
            }
            InterpolantFactoryMethodLinear(t) {
                return new dp(this.times, this.values, this.getValueSize(), t)
            }
        };
    oi.prototype.ValueTypeName = "quaternion";
    oi.prototype.InterpolantFactoryMethodSmooth = void 0;
    var Li = class extends cn {
        constructor(t, e, n) {
            super(t, e, n)
        }
    };
    Li.prototype.ValueTypeName = "string";
    Li.prototype.ValueBufferType = Array;
    Li.prototype.DefaultInterpolation = _o;
    Li.prototype.InterpolantFactoryMethodLinear = void 0;
    Li.prototype.InterpolantFactoryMethodSmooth = void 0;
    var ri = class extends cn {
        constructor(t, e, n, o) {
            super(t, e, n, o)
        }
    };
    ri.prototype.ValueTypeName = "vector";
    var Io = class {
        constructor(t = "", e = -1, n = [], o = Tf) {
            this.name = t, this.tracks = n, this.duration = e, this.blendMode = o, this.uuid = Mn(), this.userData = {}, this.duration < 0 && this.resetDuration()
        }
        static parse(t) {
            let e = [],
                n = t.tracks,
                o = 1 / (t.fps || 1);
            for (let s = 0, a = n.length; s !== a; ++s) e.push(r3(n[s]).scale(o));
            let r = new this(t.name, t.duration, e, t.blendMode);
            return r.uuid = t.uuid, r.userData = JSON.parse(t.userData || "{}"), r
        }
        static toJSON(t) {
            let e = [],
                n = t.tracks,
                o = {
                    name: t.name,
                    duration: t.duration,
                    tracks: e,
                    uuid: t.uuid,
                    blendMode: t.blendMode,
                    userData: JSON.stringify(t.userData)
                };
            for (let r = 0, s = n.length; r !== s; ++r) e.push(cn.toJSON(n[r]));
            return o
        }
        static CreateFromMorphTargetSequence(t, e, n, o) {
            let r = e.length,
                s = [];
            for (let a = 0; a < r; a++) {
                let p = [],
                    f = [];
                p.push((a + r - 1) % r, a, (a + 1) % r), f.push(0, 1, 0);
                let u = i3(p);
                p = Th(p, 1, u), f = Th(f, 1, u), !o && p[0] === 0 && (p.push(r), f.push(f[0])), s.push(new ii(".morphTargetInfluences[" + e[a].name + "]", p, f).scale(1 / n))
            }
            return new this(t, -1, s)
        }
        static findByName(t, e) {
            let n = t;
            if (!Array.isArray(t)) {
                let o = t;
                n = o.geometry && o.geometry.animations || o.animations
            }
            for (let o = 0; o < n.length; o++)
                if (n[o].name === e) return n[o];
            return null
        }
        static CreateClipsFromMorphTargetSequences(t, e, n) {
            let o = {},
                r = /^([\w-]*?)([\d]+)$/;
            for (let a = 0, p = t.length; a < p; a++) {
                let f = t[a],
                    u = f.name.match(r);
                if (u && u.length > 1) {
                    let l = u[1],
                        c = o[l];
                    c || (o[l] = c = []), c.push(f)
                }
            }
            let s = [];
            for (let a in o) s.push(this.CreateFromMorphTargetSequence(a, o[a], e, n));
            return s
        }
        static parseAnimation(t, e) {
            if (console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"), !t) return console.error("THREE.AnimationClip: No animation in JSONLoader data."), null;
            let n = function(l, c, h, y, g) {
                    if (h.length !== 0) {
                        let d = [],
                            m = [];
                        m2(h, d, m, y), d.length !== 0 && g.push(new l(c, d, m))
                    }
                },
                o = [],
                r = t.name || "default",
                s = t.fps || 30,
                a = t.blendMode,
                p = t.length || -1,
                f = t.hierarchy || [];
            for (let l = 0; l < f.length; l++) {
                let c = f[l].keys;
                if (!(!c || c.length === 0))
                    if (c[0].morphTargets) {
                        let h = {},
                            y;
                        for (y = 0; y < c.length; y++)
                            if (c[y].morphTargets)
                                for (let g = 0; g < c[y].morphTargets.length; g++) h[c[y].morphTargets[g]] = -1;
                        for (let g in h) {
                            let d = [],
                                m = [];
                            for (let x = 0; x !== c[y].morphTargets.length; ++x) {
                                let E = c[y];
                                d.push(E.time), m.push(E.morphTarget === g ? 1 : 0)
                            }
                            o.push(new ii(".morphTargetInfluence[" + g + "]", d, m))
                        }
                        p = h.length * s
                    } else {
                        let h = ".bones[" + e[l].name + "]";
                        n(ri, h + ".position", c, "pos", o), n(oi, h + ".quaternion", c, "rot", o), n(ri, h + ".scale", c, "scl", o)
                    }
            }
            return o.length === 0 ? null : new this(r, p, o, a)
        }
        resetDuration() {
            let t = this.tracks,
                e = 0;
            for (let n = 0, o = t.length; n !== o; ++n) {
                let r = this.tracks[n];
                e = Math.max(e, r.times[r.times.length - 1])
            }
            return this.duration = e, this
        }
        trim() {
            for (let t = 0; t < this.tracks.length; t++) this.tracks[t].trim(0, this.duration);
            return this
        }
        validate() {
            let t = !0;
            for (let e = 0; e < this.tracks.length; e++) t = t && this.tracks[e].validate();
            return t
        }
        optimize() {
            for (let t = 0; t < this.tracks.length; t++) this.tracks[t].optimize();
            return this
        }
        clone() {
            let t = [];
            for (let n = 0; n < this.tracks.length; n++) t.push(this.tracks[n].clone());
            let e = new this.constructor(this.name, this.duration, t, this.blendMode);
            return e.userData = JSON.parse(JSON.stringify(this.userData)), e
        }
        toJSON() {
            return this.constructor.toJSON(this)
        }
    };

    function o3(i) {
        switch (i.toLowerCase()) {
            case "scalar":
            case "double":
            case "float":
            case "number":
            case "integer":
                return ii;
            case "vector":
            case "vector2":
            case "vector3":
            case "vector4":
                return ri;
            case "color":
                return Ws;
            case "quaternion":
                return oi;
            case "bool":
            case "boolean":
                return vi;
            case "string":
                return Li
        }
        throw new Error("THREE.KeyframeTrack: Unsupported typeName: " + i)
    }

    function r3(i) {
        if (i.type === void 0) throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");
        let t = o3(i.type);
        if (i.times === void 0) {
            let e = [],
                n = [];
            m2(i.keys, e, n, "value"), i.times = e, i.values = n
        }
        return t.parse !== void 0 ? t.parse(i) : new t(i.name, i.times, i.values, i.interpolation)
    }
    var jn = {
            enabled: !1,
            files: {},
            add: function(i, t) {
                this.enabled !== !1 && (this.files[i] = t)
            },
            get: function(i) {
                if (this.enabled !== !1) return this.files[i]
            },
            remove: function(i) {
                delete this.files[i]
            },
            clear: function() {
                this.files = {}
            }
        },
        yp = class {
            constructor(t, e, n) {
                let o = this,
                    r = !1,
                    s = 0,
                    a = 0,
                    p, f = [];
                this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = n, this.abortController = new AbortController, this.itemStart = function(u) {
                    a++, r === !1 && o.onStart !== void 0 && o.onStart(u, s, a), r = !0
                }, this.itemEnd = function(u) {
                    s++, o.onProgress !== void 0 && o.onProgress(u, s, a), s === a && (r = !1, o.onLoad !== void 0 && o.onLoad())
                }, this.itemError = function(u) {
                    o.onError !== void 0 && o.onError(u)
                }, this.resolveURL = function(u) {
                    return p ? p(u) : u
                }, this.setURLModifier = function(u) {
                    return p = u, this
                }, this.addHandler = function(u, l) {
                    return f.push(u, l), this
                }, this.removeHandler = function(u) {
                    let l = f.indexOf(u);
                    return l !== -1 && f.splice(l, 2), this
                }, this.getHandler = function(u) {
                    for (let l = 0, c = f.length; l < c; l += 2) {
                        let h = f[l],
                            y = f[l + 1];
                        if (h.global && (h.lastIndex = 0), h.test(u)) return y
                    }
                    return null
                }, this.abort = function() {
                    return this.abortController.abort(), this.abortController = new AbortController, this
                }
            }
        },
        d2 = new yp,
        si = class {
            constructor(t) {
                this.manager = t !== void 0 ? t : d2, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {}
            }
            load() {}
            loadAsync(t, e) {
                let n = this;
                return new Promise(function(o, r) {
                    n.load(t, o, e, r)
                })
            }
            parse() {}
            setCrossOrigin(t) {
                return this.crossOrigin = t, this
            }
            setWithCredentials(t) {
                return this.withCredentials = t, this
            }
            setPath(t) {
                return this.path = t, this
            }
            setResourcePath(t) {
                return this.resourcePath = t, this
            }
            setRequestHeader(t) {
                return this.requestHeader = t, this
            }
            abort() {
                return this
            }
        };
    si.DEFAULT_MATERIAL_NAME = "__DEFAULT";
    var Ti = {},
        Hu = class extends Error {
            constructor(t, e) {
                super(t), this.response = e
            }
        },
        Vr = class extends si {
            constructor(t) {
                super(t), this.mimeType = "", this.responseType = "", this._abortController = new AbortController
            }
            load(t, e, n, o) {
                t === void 0 && (t = ""), this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
                let r = jn.get(`file:${t}`);
                if (r !== void 0) return this.manager.itemStart(t), setTimeout(() => {
                    e && e(r), this.manager.itemEnd(t)
                }, 0), r;
                if (Ti[t] !== void 0) {
                    Ti[t].push({
                        onLoad: e,
                        onProgress: n,
                        onError: o
                    });
                    return
                }
                Ti[t] = [], Ti[t].push({
                    onLoad: e,
                    onProgress: n,
                    onError: o
                });
                let s = new Request(t, {
                        headers: new Headers(this.requestHeader),
                        credentials: this.withCredentials ? "include" : "same-origin",
                        signal: typeof AbortSignal.any == "function" ? AbortSignal.any([this._abortController.signal, this.manager.abortController.signal]) : this._abortController.signal
                    }),
                    a = this.mimeType,
                    p = this.responseType;
                fetch(s).then(f => {
                    if (f.status === 200 || f.status === 0) {
                        if (f.status === 0 && console.warn("THREE.FileLoader: HTTP Status 0 received."), typeof ReadableStream > "u" || f.body === void 0 || f.body.getReader === void 0) return f;
                        let u = Ti[t],
                            l = f.body.getReader(),
                            c = f.headers.get("X-File-Size") || f.headers.get("Content-Length"),
                            h = c ? parseInt(c) : 0,
                            y = h !== 0,
                            g = 0,
                            d = new ReadableStream({
                                start(m) {
                                    x();

                                    function x() {
                                        l.read().then(({
                                            done: E,
                                            value: b
                                        }) => {
                                            if (E) m.close();
                                            else {
                                                g += b.byteLength;
                                                let S = new ProgressEvent("progress", {
                                                    lengthComputable: y,
                                                    loaded: g,
                                                    total: h
                                                });
                                                for (let v = 0, L = u.length; v < L; v++) {
                                                    let I = u[v];
                                                    I.onProgress && I.onProgress(S)
                                                }
                                                m.enqueue(b), x()
                                            }
                                        }, E => {
                                            m.error(E)
                                        })
                                    }
                                }
                            });
                        return new Response(d)
                    } else throw new Hu(`fetch for "${f.url}" responded with ${f.status}: ${f.statusText}`, f)
                }).then(f => {
                    switch (p) {
                        case "arraybuffer":
                            return f.arrayBuffer();
                        case "blob":
                            return f.blob();
                        case "document":
                            return f.text().then(u => new DOMParser().parseFromString(u, a));
                        case "json":
                            return f.json();
                        default:
                            if (a === "") return f.text();
                            {
                                let l = /charset="?([^;"\s]*)"?/i.exec(a),
                                    c = l && l[1] ? l[1].toLowerCase() : void 0,
                                    h = new TextDecoder(c);
                                return f.arrayBuffer().then(y => h.decode(y))
                            }
                    }
                }).then(f => {
                    jn.add(`file:${t}`, f);
                    let u = Ti[t];
                    delete Ti[t];
                    for (let l = 0, c = u.length; l < c; l++) {
                        let h = u[l];
                        h.onLoad && h.onLoad(f)
                    }
                }).catch(f => {
                    let u = Ti[t];
                    if (u === void 0) throw this.manager.itemError(t), f;
                    delete Ti[t];
                    for (let l = 0, c = u.length; l < c; l++) {
                        let h = u[l];
                        h.onError && h.onError(f)
                    }
                    this.manager.itemError(t)
                }).finally(() => {
                    this.manager.itemEnd(t)
                }), this.manager.itemStart(t)
            }
            setResponseType(t) {
                return this.responseType = t, this
            }
            setMimeType(t) {
                return this.mimeType = t, this
            }
            abort() {
                return this._abortController.abort(), this._abortController = new AbortController, this
            }
        };
    var mr = new WeakMap,
        gp = class extends si {
            constructor(t) {
                super(t)
            }
            load(t, e, n, o) {
                this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
                let r = this,
                    s = jn.get(`image:${t}`);
                if (s !== void 0) {
                    if (s.complete === !0) r.manager.itemStart(t), setTimeout(function() {
                        e && e(s), r.manager.itemEnd(t)
                    }, 0);
                    else {
                        let l = mr.get(s);
                        l === void 0 && (l = [], mr.set(s, l)), l.push({
                            onLoad: e,
                            onError: o
                        })
                    }
                    return s
                }
                let a = wr("img");

                function p() {
                    u(), e && e(this);
                    let l = mr.get(this) || [];
                    for (let c = 0; c < l.length; c++) {
                        let h = l[c];
                        h.onLoad && h.onLoad(this)
                    }
                    mr.delete(this), r.manager.itemEnd(t)
                }

                function f(l) {
                    u(), o && o(l), jn.remove(`image:${t}`);
                    let c = mr.get(this) || [];
                    for (let h = 0; h < c.length; h++) {
                        let y = c[h];
                        y.onError && y.onError(l)
                    }
                    mr.delete(this), r.manager.itemError(t), r.manager.itemEnd(t)
                }

                function u() {
                    a.removeEventListener("load", p, !1), a.removeEventListener("error", f, !1)
                }
                return a.addEventListener("load", p, !1), a.addEventListener("error", f, !1), t.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (a.crossOrigin = this.crossOrigin), jn.add(`image:${t}`, a), r.manager.itemStart(t), a.src = t, a
            }
        };
    var Gs = class extends si {
            constructor(t) {
                super(t)
            }
            load(t, e, n, o) {
                let r = new He,
                    s = new gp(this.manager);
                return s.setCrossOrigin(this.crossOrigin), s.setPath(this.path), s.load(t, function(a) {
                    r.image = a, r.needsUpdate = !0, e !== void 0 && e(r)
                }, n, o), r
            }
        },
        Vo = class extends be {
            constructor(t, e = 1) {
                super(), this.isLight = !0, this.type = "Light", this.color = new yt(t), this.intensity = e
            }
            dispose() {}
            copy(t, e) {
                return super.copy(t, e), this.color.copy(t.color), this.intensity = t.intensity, this
            }
            toJSON(t) {
                let e = super.toJSON(t);
                return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, this.groundColor !== void 0 && (e.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (e.object.distance = this.distance), this.angle !== void 0 && (e.object.angle = this.angle), this.decay !== void 0 && (e.object.decay = this.decay), this.penumbra !== void 0 && (e.object.penumbra = this.penumbra), this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (e.object.target = this.target.uuid), e
            }
        },
        Zs = class extends Vo {
            constructor(t, e, n) {
                super(t, n), this.isHemisphereLight = !0, this.type = "HemisphereLight", this.position.copy(be.DEFAULT_UP), this.updateMatrix(), this.groundColor = new yt(e)
            }
            copy(t, e) {
                return super.copy(t, e), this.groundColor.copy(t.groundColor), this
            }
        },
        Du = new kt,
        _h = new D,
        Ah = new D,
        qs = class {
            constructor(t) {
                this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new at(512, 512), this.mapType = Wn, this.map = null, this.mapPass = null, this.matrix = new kt, this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new Rr, this._frameExtents = new at(1, 1), this._viewportCount = 1, this._viewports = [new se(0, 0, 1, 1)]
            }
            getViewportCount() {
                return this._viewportCount
            }
            getFrustum() {
                return this._frustum
            }
            updateMatrices(t) {
                let e = this.camera,
                    n = this.matrix;
                _h.setFromMatrixPosition(t.matrixWorld), e.position.copy(_h), Ah.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(Ah), e.updateMatrixWorld(), Du.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Du, e.coordinateSystem, e.reversedDepth), e.reversedDepth ? n.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, 1, 0, 0, 0, 0, 1) : n.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1), n.multiply(Du)
            }
            getViewport(t) {
                return this._viewports[t]
            }
            getFrameExtents() {
                return this._frameExtents
            }
            dispose() {
                this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose()
            }
            copy(t) {
                return this.camera = t.camera.clone(), this.intensity = t.intensity, this.bias = t.bias, this.radius = t.radius, this.autoUpdate = t.autoUpdate, this.needsUpdate = t.needsUpdate, this.normalBias = t.normalBias, this.blurSamples = t.blurSamples, this.mapSize.copy(t.mapSize), this
            }
            clone() {
                return new this.constructor().copy(this)
            }
            toJSON() {
                let t = {};
                return this.intensity !== 1 && (t.intensity = this.intensity), this.bias !== 0 && (t.bias = this.bias), this.normalBias !== 0 && (t.normalBias = this.normalBias), this.radius !== 1 && (t.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (t.mapSize = this.mapSize.toArray()), t.camera = this.camera.toJSON(!1).object, delete t.camera.matrix, t
            }
        },
        Fu = class extends qs {
            constructor() {
                super(new Ve(50, 1, .5, 500)), this.isSpotLightShadow = !0, this.focus = 1, this.aspect = 1
            }
            updateMatrices(t) {
                let e = this.camera,
                    n = Co * 2 * t.angle * this.focus,
                    o = this.mapSize.width / this.mapSize.height * this.aspect,
                    r = t.distance || e.far;
                (n !== e.fov || o !== e.aspect || r !== e.far) && (e.fov = n, e.aspect = o, e.far = r, e.updateProjectionMatrix()), super.updateMatrices(t)
            }
            copy(t) {
                return super.copy(t), this.focus = t.focus, this
            }
        },
        Qs = class extends Vo {
            constructor(t, e, n = 0, o = Math.PI / 3, r = 0, s = 2) {
                super(t, e), this.isSpotLight = !0, this.type = "SpotLight", this.position.copy(be.DEFAULT_UP), this.updateMatrix(), this.target = new be, this.distance = n, this.angle = o, this.penumbra = r, this.decay = s, this.map = null, this.shadow = new Fu
            }
            get power() {
                return this.intensity * Math.PI
            }
            set power(t) {
                this.intensity = t / Math.PI
            }
            dispose() {
                this.shadow.dispose()
            }
            copy(t, e) {
                return super.copy(t, e), this.distance = t.distance, this.angle = t.angle, this.penumbra = t.penumbra, this.decay = t.decay, this.target = t.target.clone(), this.shadow = t.shadow.clone(), this
            }
        },
        Ch = new kt,
        us = new D,
        Iu = new D,
        zu = class extends qs {
            constructor() {
                super(new Ve(90, 1, .5, 500)), this.isPointLightShadow = !0, this._frameExtents = new at(4, 2), this._viewportCount = 6, this._viewports = [new se(2, 1, 1, 1), new se(0, 1, 1, 1), new se(3, 1, 1, 1), new se(1, 1, 1, 1), new se(3, 0, 1, 1), new se(1, 0, 1, 1)], this._cubeDirections = [new D(1, 0, 0), new D(-1, 0, 0), new D(0, 0, 1), new D(0, 0, -1), new D(0, 1, 0), new D(0, -1, 0)], this._cubeUps = [new D(0, 1, 0), new D(0, 1, 0), new D(0, 1, 0), new D(0, 1, 0), new D(0, 0, 1), new D(0, 0, -1)]
            }
            updateMatrices(t, e = 0) {
                let n = this.camera,
                    o = this.matrix,
                    r = t.distance || n.far;
                r !== n.far && (n.far = r, n.updateProjectionMatrix()), us.setFromMatrixPosition(t.matrixWorld), n.position.copy(us), Iu.copy(n.position), Iu.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), n.lookAt(Iu), n.updateMatrixWorld(), o.makeTranslation(-us.x, -us.y, -us.z), Ch.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Ch, n.coordinateSystem, n.reversedDepth)
            }
        },
        ji = class extends Vo {
            constructor(t, e, n = 0, o = 2) {
                super(t, e), this.isPointLight = !0, this.type = "PointLight", this.distance = n, this.decay = o, this.shadow = new zu
            }
            get power() {
                return this.intensity * 4 * Math.PI
            }
            set power(t) {
                this.intensity = t / (4 * Math.PI)
            }
            dispose() {
                this.shadow.dispose()
            }
            copy(t, e) {
                return super.copy(t, e), this.distance = t.distance, this.decay = t.decay, this.shadow = t.shadow.clone(), this
            }
        },
        Si = class extends _s {
            constructor(t = -1, e = 1, n = 1, o = -1, r = .1, s = 2e3) {
                super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = n, this.bottom = o, this.near = r, this.far = s, this.updateProjectionMatrix()
            }
            copy(t, e) {
                return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this
            }
            setViewOffset(t, e, n, o, r, s) {
                this.view === null && (this.view = {
                    enabled: !0,
                    fullWidth: 1,
                    fullHeight: 1,
                    offsetX: 0,
                    offsetY: 0,
                    width: 1,
                    height: 1
                }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = o, this.view.width = r, this.view.height = s, this.updateProjectionMatrix()
            }
            clearViewOffset() {
                this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix()
            }
            updateProjectionMatrix() {
                let t = (this.right - this.left) / (2 * this.zoom),
                    e = (this.top - this.bottom) / (2 * this.zoom),
                    n = (this.right + this.left) / 2,
                    o = (this.top + this.bottom) / 2,
                    r = n - t,
                    s = n + t,
                    a = o + e,
                    p = o - e;
                if (this.view !== null && this.view.enabled) {
                    let f = (this.right - this.left) / this.view.fullWidth / this.zoom,
                        u = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
                    r += f * this.view.offsetX, s = r + f * this.view.width, a -= u * this.view.offsetY, p = a - u * this.view.height
                }
                this.projectionMatrix.makeOrthographic(r, s, a, p, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert()
            }
            toJSON(t) {
                let e = super.toJSON(t);
                return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e
            }
        },
        $u = class extends qs {
            constructor() {
                super(new Si(-5, 5, 5, -5, .5, 500)), this.isDirectionalLightShadow = !0
            }
        },
        No = class extends Vo {
            constructor(t, e) {
                super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(be.DEFAULT_UP), this.updateMatrix(), this.target = new be, this.shadow = new $u
            }
            dispose() {
                this.shadow.dispose()
            }
            copy(t) {
                return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this
            }
        };
    var Mi = class {
        static extractUrlBase(t) {
            let e = t.lastIndexOf("/");
            return e === -1 ? "./" : t.slice(0, e + 1)
        }
        static resolveURL(t, e) {
            return typeof t != "string" || t === "" ? "" : (/^https?:\/\//i.test(e) && /^\//.test(t) && (e = e.replace(/(^https?:\/\/[^\/]+).*/i, "$1")), /^(https?:)?\/\//i.test(t) || /^data:.*,.*$/i.test(t) || /^blob:.*$/i.test(t) ? t : e + t)
        }
    };
    var Vu = new WeakMap,
        Xs = class extends si {
            constructor(t) {
                super(t), this.isImageBitmapLoader = !0, typeof createImageBitmap > "u" && console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."), typeof fetch > "u" && console.warn("THREE.ImageBitmapLoader: fetch() not supported."), this.options = {
                    premultiplyAlpha: "none"
                }, this._abortController = new AbortController
            }
            setOptions(t) {
                return this.options = t, this
            }
            load(t, e, n, o) {
                t === void 0 && (t = ""), this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
                let r = this,
                    s = jn.get(`image-bitmap:${t}`);
                if (s !== void 0) {
                    if (r.manager.itemStart(t), s.then) {
                        s.then(f => {
                            if (Vu.has(s) === !0) o && o(Vu.get(s)), r.manager.itemError(t), r.manager.itemEnd(t);
                            else return e && e(f), r.manager.itemEnd(t), f
                        });
                        return
                    }
                    return setTimeout(function() {
                        e && e(s), r.manager.itemEnd(t)
                    }, 0), s
                }
                let a = {};
                a.credentials = this.crossOrigin === "anonymous" ? "same-origin" : "include", a.headers = this.requestHeader, a.signal = typeof AbortSignal.any == "function" ? AbortSignal.any([this._abortController.signal, this.manager.abortController.signal]) : this._abortController.signal;
                let p = fetch(t, a).then(function(f) {
                    return f.blob()
                }).then(function(f) {
                    return createImageBitmap(f, Object.assign(r.options, {
                        colorSpaceConversion: "none"
                    }))
                }).then(function(f) {
                    return jn.add(`image-bitmap:${t}`, f), e && e(f), r.manager.itemEnd(t), f
                }).catch(function(f) {
                    o && o(f), Vu.set(p, f), jn.remove(`image-bitmap:${t}`), r.manager.itemError(t), r.manager.itemEnd(t)
                });
                jn.add(`image-bitmap:${t}`, p), r.manager.itemStart(t)
            }
            abort() {
                return this._abortController.abort(), this._abortController = new AbortController, this
            }
        };
    var bp = class extends Ve {
            constructor(t = []) {
                super(), this.isArrayCamera = !0, this.isMultiViewCamera = !1, this.cameras = t
            }
        },
        Ys = class {
            constructor(t = !0) {
                this.autoStart = t, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, this.running = !1
            }
            start() {
                this.startTime = performance.now(), this.oldTime = this.startTime, this.elapsedTime = 0, this.running = !0
            }
            stop() {
                this.getElapsedTime(), this.running = !1, this.autoStart = !1
            }
            getElapsedTime() {
                return this.getDelta(), this.elapsedTime
            }
            getDelta() {
                let t = 0;
                if (this.autoStart && !this.running) return this.start(), 0;
                if (this.running) {
                    let e = performance.now();
                    t = (e - this.oldTime) / 1e3, this.oldTime = e, this.elapsedTime += t
                }
                return t
            }
        };
    var wp = class {
            constructor(t, e, n) {
                this.binding = t, this.valueSize = n;
                let o, r, s;
                switch (e) {
                    case "quaternion":
                        o = this._slerp, r = this._slerpAdditive, s = this._setAdditiveIdentityQuaternion, this.buffer = new Float64Array(n * 6), this._workIndex = 5;
                        break;
                    case "string":
                    case "bool":
                        o = this._select, r = this._select, s = this._setAdditiveIdentityOther, this.buffer = new Array(n * 5);
                        break;
                    default:
                        o = this._lerp, r = this._lerpAdditive, s = this._setAdditiveIdentityNumeric, this.buffer = new Float64Array(n * 5)
                }
                this._mixBufferRegion = o, this._mixBufferRegionAdditive = r, this._setIdentity = s, this._origIndex = 3, this._addIndex = 4, this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0, this.useCount = 0, this.referenceCount = 0
            }
            accumulate(t, e) {
                let n = this.buffer,
                    o = this.valueSize,
                    r = t * o + o,
                    s = this.cumulativeWeight;
                if (s === 0) {
                    for (let a = 0; a !== o; ++a) n[r + a] = n[a];
                    s = e
                } else {
                    s += e;
                    let a = e / s;
                    this._mixBufferRegion(n, r, 0, a, o)
                }
                this.cumulativeWeight = s
            }
            accumulateAdditive(t) {
                let e = this.buffer,
                    n = this.valueSize,
                    o = n * this._addIndex;
                this.cumulativeWeightAdditive === 0 && this._setIdentity(), this._mixBufferRegionAdditive(e, o, 0, t, n), this.cumulativeWeightAdditive += t
            }
            apply(t) {
                let e = this.valueSize,
                    n = this.buffer,
                    o = t * e + e,
                    r = this.cumulativeWeight,
                    s = this.cumulativeWeightAdditive,
                    a = this.binding;
                if (this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0, r < 1) {
                    let p = e * this._origIndex;
                    this._mixBufferRegion(n, o, p, 1 - r, e)
                }
                s > 0 && this._mixBufferRegionAdditive(n, o, this._addIndex * e, 1, e);
                for (let p = e, f = e + e; p !== f; ++p)
                    if (n[p] !== n[p + e]) {
                        a.setValue(n, o);
                        break
                    }
            }
            saveOriginalState() {
                let t = this.binding,
                    e = this.buffer,
                    n = this.valueSize,
                    o = n * this._origIndex;
                t.getValue(e, o);
                for (let r = n, s = o; r !== s; ++r) e[r] = e[o + r % n];
                this._setIdentity(), this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0
            }
            restoreOriginalState() {
                let t = this.valueSize * 3;
                this.binding.setValue(this.buffer, t)
            }
            _setAdditiveIdentityNumeric() {
                let t = this._addIndex * this.valueSize,
                    e = t + this.valueSize;
                for (let n = t; n < e; n++) this.buffer[n] = 0
            }
            _setAdditiveIdentityQuaternion() {
                this._setAdditiveIdentityNumeric(), this.buffer[this._addIndex * this.valueSize + 3] = 1
            }
            _setAdditiveIdentityOther() {
                let t = this._origIndex * this.valueSize,
                    e = this._addIndex * this.valueSize;
                for (let n = 0; n < this.valueSize; n++) this.buffer[e + n] = this.buffer[t + n]
            }
            _select(t, e, n, o, r) {
                if (o >= .5)
                    for (let s = 0; s !== r; ++s) t[e + s] = t[n + s]
            }
            _slerp(t, e, n, o) {
                ze.slerpFlat(t, e, t, e, t, n, o)
            }
            _slerpAdditive(t, e, n, o, r) {
                let s = this._workIndex * r;
                ze.multiplyQuaternionsFlat(t, s, t, e, t, n), ze.slerpFlat(t, e, t, e, t, s, o)
            }
            _lerp(t, e, n, o, r) {
                let s = 1 - o;
                for (let a = 0; a !== r; ++a) {
                    let p = e + a;
                    t[p] = t[p] * s + t[n + a] * o
                }
            }
            _lerpAdditive(t, e, n, o, r) {
                for (let s = 0; s !== r; ++s) {
                    let a = e + s;
                    t[a] = t[a] + t[n + s] * o
                }
            }
        },
        hl = "\\[\\]\\.:\\/",
        s3 = new RegExp("[" + hl + "]", "g"),
        ml = "[^" + hl + "]",
        a3 = "[^" + hl.replace("\\.", "") + "]",
        p3 = /((?:WC+[\/:])*)/.source.replace("WC", ml),
        f3 = /(WCOD+)?/.source.replace("WCOD", a3),
        u3 = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", ml),
        l3 = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", ml),
        c3 = new RegExp("^" + p3 + f3 + u3 + l3 + "$"),
        h3 = ["material", "materials", "bones", "map"],
        Wu = class {
            constructor(t, e, n) {
                let o = n || ge.parseTrackName(e);
                this._targetGroup = t, this._bindings = t.subscribe_(e, o)
            }
            getValue(t, e) {
                this.bind();
                let n = this._targetGroup.nCachedObjects_,
                    o = this._bindings[n];
                o !== void 0 && o.getValue(t, e)
            }
            setValue(t, e) {
                let n = this._bindings;
                for (let o = this._targetGroup.nCachedObjects_, r = n.length; o !== r; ++o) n[o].setValue(t, e)
            }
            bind() {
                let t = this._bindings;
                for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].bind()
            }
            unbind() {
                let t = this._bindings;
                for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].unbind()
            }
        },
        ge = class i {
            constructor(t, e, n) {
                this.path = e, this.parsedPath = n || i.parseTrackName(e), this.node = i.findNode(t, this.parsedPath.nodeName), this.rootNode = t, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound
            }
            static create(t, e, n) {
                return t && t.isAnimationObjectGroup ? new i.Composite(t, e, n) : new i(t, e, n)
            }
            static sanitizeNodeName(t) {
                return t.replace(/\s/g, "_").replace(s3, "")
            }
            static parseTrackName(t) {
                let e = c3.exec(t);
                if (e === null) throw new Error("PropertyBinding: Cannot parse trackName: " + t);
                let n = {
                        nodeName: e[2],
                        objectName: e[3],
                        objectIndex: e[4],
                        propertyName: e[5],
                        propertyIndex: e[6]
                    },
                    o = n.nodeName && n.nodeName.lastIndexOf(".");
                if (o !== void 0 && o !== -1) {
                    let r = n.nodeName.substring(o + 1);
                    h3.indexOf(r) !== -1 && (n.nodeName = n.nodeName.substring(0, o), n.objectName = r)
                }
                if (n.propertyName === null || n.propertyName.length === 0) throw new Error("PropertyBinding: can not parse propertyName from trackName: " + t);
                return n
            }
            static findNode(t, e) {
                if (e === void 0 || e === "" || e === "." || e === -1 || e === t.name || e === t.uuid) return t;
                if (t.skeleton) {
                    let n = t.skeleton.getBoneByName(e);
                    if (n !== void 0) return n
                }
                if (t.children) {
                    let n = function(r) {
                            for (let s = 0; s < r.length; s++) {
                                let a = r[s];
                                if (a.name === e || a.uuid === e) return a;
                                let p = n(a.children);
                                if (p) return p
                            }
                            return null
                        },
                        o = n(t.children);
                    if (o) return o
                }
                return null
            }
            _getValue_unavailable() {}
            _setValue_unavailable() {}
            _getValue_direct(t, e) {
                t[e] = this.targetObject[this.propertyName]
            }
            _getValue_array(t, e) {
                let n = this.resolvedProperty;
                for (let o = 0, r = n.length; o !== r; ++o) t[e++] = n[o]
            }
            _getValue_arrayElement(t, e) {
                t[e] = this.resolvedProperty[this.propertyIndex]
            }
            _getValue_toArray(t, e) {
                this.resolvedProperty.toArray(t, e)
            }
            _setValue_direct(t, e) {
                this.targetObject[this.propertyName] = t[e]
            }
            _setValue_direct_setNeedsUpdate(t, e) {
                this.targetObject[this.propertyName] = t[e], this.targetObject.needsUpdate = !0
            }
            _setValue_direct_setMatrixWorldNeedsUpdate(t, e) {
                this.targetObject[this.propertyName] = t[e], this.targetObject.matrixWorldNeedsUpdate = !0
            }
            _setValue_array(t, e) {
                let n = this.resolvedProperty;
                for (let o = 0, r = n.length; o !== r; ++o) n[o] = t[e++]
            }
            _setValue_array_setNeedsUpdate(t, e) {
                let n = this.resolvedProperty;
                for (let o = 0, r = n.length; o !== r; ++o) n[o] = t[e++];
                this.targetObject.needsUpdate = !0
            }
            _setValue_array_setMatrixWorldNeedsUpdate(t, e) {
                let n = this.resolvedProperty;
                for (let o = 0, r = n.length; o !== r; ++o) n[o] = t[e++];
                this.targetObject.matrixWorldNeedsUpdate = !0
            }
            _setValue_arrayElement(t, e) {
                this.resolvedProperty[this.propertyIndex] = t[e]
            }
            _setValue_arrayElement_setNeedsUpdate(t, e) {
                this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.needsUpdate = !0
            }
            _setValue_arrayElement_setMatrixWorldNeedsUpdate(t, e) {
                this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.matrixWorldNeedsUpdate = !0
            }
            _setValue_fromArray(t, e) {
                this.resolvedProperty.fromArray(t, e)
            }
            _setValue_fromArray_setNeedsUpdate(t, e) {
                this.resolvedProperty.fromArray(t, e), this.targetObject.needsUpdate = !0
            }
            _setValue_fromArray_setMatrixWorldNeedsUpdate(t, e) {
                this.resolvedProperty.fromArray(t, e), this.targetObject.matrixWorldNeedsUpdate = !0
            }
            _getValue_unbound(t, e) {
                this.bind(), this.getValue(t, e)
            }
            _setValue_unbound(t, e) {
                this.bind(), this.setValue(t, e)
            }
            bind() {
                let t = this.node,
                    e = this.parsedPath,
                    n = e.objectName,
                    o = e.propertyName,
                    r = e.propertyIndex;
                if (t || (t = i.findNode(this.rootNode, e.nodeName), this.node = t), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !t) {
                    console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
                    return
                }
                if (n) {
                    let f = e.objectIndex;
                    switch (n) {
                        case "materials":
                            if (!t.material) {
                                console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
                                return
                            }
                            if (!t.material.materials) {
                                console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
                                return
                            }
                            t = t.material.materials;
                            break;
                        case "bones":
                            if (!t.skeleton) {
                                console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
                                return
                            }
                            t = t.skeleton.bones;
                            for (let u = 0; u < t.length; u++)
                                if (t[u].name === f) {
                                    f = u;
                                    break
                                } break;
                        case "map":
                            if ("map" in t) {
                                t = t.map;
                                break
                            }
                            if (!t.material) {
                                console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
                                return
                            }
                            if (!t.material.map) {
                                console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
                                return
                            }
                            t = t.material.map;
                            break;
                        default:
                            if (t[n] === void 0) {
                                console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
                                return
                            }
                            t = t[n]
                    }
                    if (f !== void 0) {
                        if (t[f] === void 0) {
                            console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t);
                            return
                        }
                        t = t[f]
                    }
                }
                let s = t[o];
                if (s === void 0) {
                    let f = e.nodeName;
                    console.error("THREE.PropertyBinding: Trying to update property for track: " + f + "." + o + " but it wasn't found.", t);
                    return
                }
                let a = this.Versioning.None;
                this.targetObject = t, t.isMaterial === !0 ? a = this.Versioning.NeedsUpdate : t.isObject3D === !0 && (a = this.Versioning.MatrixWorldNeedsUpdate);
                let p = this.BindingType.Direct;
                if (r !== void 0) {
                    if (o === "morphTargetInfluences") {
                        if (!t.geometry) {
                            console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
                            return
                        }
                        if (!t.geometry.morphAttributes) {
                            console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
                            return
                        }
                        t.morphTargetDictionary[r] !== void 0 && (r = t.morphTargetDictionary[r])
                    }
                    p = this.BindingType.ArrayElement, this.resolvedProperty = s, this.propertyIndex = r
                } else s.fromArray !== void 0 && s.toArray !== void 0 ? (p = this.BindingType.HasFromToArray, this.resolvedProperty = s) : Array.isArray(s) ? (p = this.BindingType.EntireArray, this.resolvedProperty = s) : this.propertyName = o;
                this.getValue = this.GetterByBindingType[p], this.setValue = this.SetterByBindingTypeAndVersioning[p][a]
            }
            unbind() {
                this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound
            }
        };
    ge.Composite = Wu;
    ge.prototype.BindingType = {
        Direct: 0,
        EntireArray: 1,
        ArrayElement: 2,
        HasFromToArray: 3
    };
    ge.prototype.Versioning = {
        None: 0,
        NeedsUpdate: 1,
        MatrixWorldNeedsUpdate: 2
    };
    ge.prototype.GetterByBindingType = [ge.prototype._getValue_direct, ge.prototype._getValue_array, ge.prototype._getValue_arrayElement, ge.prototype._getValue_toArray];
    ge.prototype.SetterByBindingTypeAndVersioning = [
        [ge.prototype._setValue_direct, ge.prototype._setValue_direct_setNeedsUpdate, ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],
        [ge.prototype._setValue_array, ge.prototype._setValue_array_setNeedsUpdate, ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],
        [ge.prototype._setValue_arrayElement, ge.prototype._setValue_arrayElement_setNeedsUpdate, ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],
        [ge.prototype._setValue_fromArray, ge.prototype._setValue_fromArray_setNeedsUpdate, ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]
    ];
    var Ep = class {
            constructor(t, e, n = null, o = e.blendMode) {
                this._mixer = t, this._clip = e, this._localRoot = n, this.blendMode = o;
                let r = e.tracks,
                    s = r.length,
                    a = new Array(s),
                    p = {
                        endingStart: wo,
                        endingEnd: wo
                    };
                for (let f = 0; f !== s; ++f) {
                    let u = r[f].createInterpolant(null);
                    a[f] = u, u.settings = p
                }
                this._interpolantSettings = p, this._interpolants = a, this._propertyBindings = new Array(s), this._cacheIndex = null, this._byClipCacheIndex = null, this._timeScaleInterpolant = null, this._weightInterpolant = null, this.loop = xf, this._loopCount = -1, this._startTime = null, this.time = 0, this.timeScale = 1, this._effectiveTimeScale = 1, this.weight = 1, this._effectiveWeight = 1, this.repetitions = 1 / 0, this.paused = !1, this.enabled = !0, this.clampWhenFinished = !1, this.zeroSlopeAtStart = !0, this.zeroSlopeAtEnd = !0
            }
            play() {
                return this._mixer._activateAction(this), this
            }
            stop() {
                return this._mixer._deactivateAction(this), this.reset()
            }
            reset() {
                return this.paused = !1, this.enabled = !0, this.time = 0, this._loopCount = -1, this._startTime = null, this.stopFading().stopWarping()
            }
            isRunning() {
                return this.enabled && !this.paused && this.timeScale !== 0 && this._startTime === null && this._mixer._isActiveAction(this)
            }
            isScheduled() {
                return this._mixer._isActiveAction(this)
            }
            startAt(t) {
                return this._startTime = t, this
            }
            setLoop(t, e) {
                return this.loop = t, this.repetitions = e, this
            }
            setEffectiveWeight(t) {
                return this.weight = t, this._effectiveWeight = this.enabled ? t : 0, this.stopFading()
            }
            getEffectiveWeight() {
                return this._effectiveWeight
            }
            fadeIn(t) {
                return this._scheduleFading(t, 0, 1)
            }
            fadeOut(t) {
                return this._scheduleFading(t, 1, 0)
            }
            crossFadeFrom(t, e, n = !1) {
                if (t.fadeOut(e), this.fadeIn(e), n === !0) {
                    let o = this._clip.duration,
                        r = t._clip.duration,
                        s = r / o,
                        a = o / r;
                    t.warp(1, s, e), this.warp(a, 1, e)
                }
                return this
            }
            crossFadeTo(t, e, n = !1) {
                return t.crossFadeFrom(this, e, n)
            }
            stopFading() {
                let t = this._weightInterpolant;
                return t !== null && (this._weightInterpolant = null, this._mixer._takeBackControlInterpolant(t)), this
            }
            setEffectiveTimeScale(t) {
                return this.timeScale = t, this._effectiveTimeScale = this.paused ? 0 : t, this.stopWarping()
            }
            getEffectiveTimeScale() {
                return this._effectiveTimeScale
            }
            setDuration(t) {
                return this.timeScale = this._clip.duration / t, this.stopWarping()
            }
            syncWith(t) {
                return this.time = t.time, this.timeScale = t.timeScale, this.stopWarping()
            }
            halt(t) {
                return this.warp(this._effectiveTimeScale, 0, t)
            }
            warp(t, e, n) {
                let o = this._mixer,
                    r = o.time,
                    s = this.timeScale,
                    a = this._timeScaleInterpolant;
                a === null && (a = o._lendControlInterpolant(), this._timeScaleInterpolant = a);
                let p = a.parameterPositions,
                    f = a.sampleValues;
                return p[0] = r, p[1] = r + n, f[0] = t / s, f[1] = e / s, this
            }
            stopWarping() {
                let t = this._timeScaleInterpolant;
                return t !== null && (this._timeScaleInterpolant = null, this._mixer._takeBackControlInterpolant(t)), this
            }
            getMixer() {
                return this._mixer
            }
            getClip() {
                return this._clip
            }
            getRoot() {
                return this._localRoot || this._mixer._root
            }
            _update(t, e, n, o) {
                if (!this.enabled) {
                    this._updateWeight(t);
                    return
                }
                let r = this._startTime;
                if (r !== null) {
                    let p = (t - r) * n;
                    p < 0 || n === 0 ? e = 0 : (this._startTime = null, e = n * p)
                }
                e *= this._updateTimeScale(t);
                let s = this._updateTime(e),
                    a = this._updateWeight(t);
                if (a > 0) {
                    let p = this._interpolants,
                        f = this._propertyBindings;
                    switch (this.blendMode) {
                        case Yh:
                            for (let u = 0, l = p.length; u !== l; ++u) p[u].evaluate(s), f[u].accumulateAdditive(a);
                            break;
                        case Tf:
                        default:
                            for (let u = 0, l = p.length; u !== l; ++u) p[u].evaluate(s), f[u].accumulate(o, a)
                    }
                }
            }
            _updateWeight(t) {
                let e = 0;
                if (this.enabled) {
                    e = this.weight;
                    let n = this._weightInterpolant;
                    if (n !== null) {
                        let o = n.evaluate(t)[0];
                        e *= o, t > n.parameterPositions[1] && (this.stopFading(), o === 0 && (this.enabled = !1))
                    }
                }
                return this._effectiveWeight = e, e
            }
            _updateTimeScale(t) {
                let e = 0;
                if (!this.paused) {
                    e = this.timeScale;
                    let n = this._timeScaleInterpolant;
                    if (n !== null) {
                        let o = n.evaluate(t)[0];
                        e *= o, t > n.parameterPositions[1] && (this.stopWarping(), e === 0 ? this.paused = !0 : this.timeScale = e)
                    }
                }
                return this._effectiveTimeScale = e, e
            }
            _updateTime(t) {
                let e = this._clip.duration,
                    n = this.loop,
                    o = this.time + t,
                    r = this._loopCount,
                    s = n === Xh;
                if (t === 0) return r === -1 ? o : s && (r & 1) === 1 ? e - o : o;
                if (n === Ef) {
                    r === -1 && (this._loopCount = 0, this._setEndings(!0, !0, !1));
                    t: {
                        if (o >= e) o = e;
                        else if (o < 0) o = 0;
                        else {
                            this.time = o;
                            break t
                        }
                        this.clampWhenFinished ? this.paused = !0 : this.enabled = !1,
                        this.time = o,
                        this._mixer.dispatchEvent({
                            type: "finished",
                            action: this,
                            direction: t < 0 ? -1 : 1
                        })
                    }
                } else {
                    if (r === -1 && (t >= 0 ? (r = 0, this._setEndings(!0, this.repetitions === 0, s)) : this._setEndings(this.repetitions === 0, !0, s)), o >= e || o < 0) {
                        let a = Math.floor(o / e);
                        o -= e * a, r += Math.abs(a);
                        let p = this.repetitions - r;
                        if (p <= 0) this.clampWhenFinished ? this.paused = !0 : this.enabled = !1, o = t > 0 ? e : 0, this.time = o, this._mixer.dispatchEvent({
                            type: "finished",
                            action: this,
                            direction: t > 0 ? 1 : -1
                        });
                        else {
                            if (p === 1) {
                                let f = t < 0;
                                this._setEndings(f, !f, s)
                            } else this._setEndings(!1, !1, s);
                            this._loopCount = r, this.time = o, this._mixer.dispatchEvent({
                                type: "loop",
                                action: this,
                                loopDelta: a
                            })
                        }
                    } else this.time = o;
                    if (s && (r & 1) === 1) return e - o
                }
                return o
            }
            _setEndings(t, e, n) {
                let o = this._interpolantSettings;
                n ? (o.endingStart = Eo, o.endingEnd = Eo) : (t ? o.endingStart = this.zeroSlopeAtStart ? Eo : wo : o.endingStart = ys, e ? o.endingEnd = this.zeroSlopeAtEnd ? Eo : wo : o.endingEnd = ys)
            }
            _scheduleFading(t, e, n) {
                let o = this._mixer,
                    r = o.time,
                    s = this._weightInterpolant;
                s === null && (s = o._lendControlInterpolant(), this._weightInterpolant = s);
                let a = s.parameterPositions,
                    p = s.sampleValues;
                return a[0] = r, p[0] = e, a[1] = r + t, p[1] = n, this
            }
        },
        m3 = new Float32Array(1),
        js = class extends Kn {
            constructor(t) {
                super(), this._root = t, this._initMemoryManager(), this._accuIndex = 0, this.time = 0, this.timeScale = 1
            }
            _bindAction(t, e) {
                let n = t._localRoot || this._root,
                    o = t._clip.tracks,
                    r = o.length,
                    s = t._propertyBindings,
                    a = t._interpolants,
                    p = n.uuid,
                    f = this._bindingsByRootAndName,
                    u = f[p];
                u === void 0 && (u = {}, f[p] = u);
                for (let l = 0; l !== r; ++l) {
                    let c = o[l],
                        h = c.name,
                        y = u[h];
                    if (y !== void 0) ++y.referenceCount, s[l] = y;
                    else {
                        if (y = s[l], y !== void 0) {
                            y._cacheIndex === null && (++y.referenceCount, this._addInactiveBinding(y, p, h));
                            continue
                        }
                        let g = e && e._propertyBindings[l].binding.parsedPath;
                        y = new wp(ge.create(n, h, g), c.ValueTypeName, c.getValueSize()), ++y.referenceCount, this._addInactiveBinding(y, p, h), s[l] = y
                    }
                    a[l].resultBuffer = y.buffer
                }
            }
            _activateAction(t) {
                if (!this._isActiveAction(t)) {
                    if (t._cacheIndex === null) {
                        let n = (t._localRoot || this._root).uuid,
                            o = t._clip.uuid,
                            r = this._actionsByClip[o];
                        this._bindAction(t, r && r.knownActions[0]), this._addInactiveAction(t, o, n)
                    }
                    let e = t._propertyBindings;
                    for (let n = 0, o = e.length; n !== o; ++n) {
                        let r = e[n];
                        r.useCount++ === 0 && (this._lendBinding(r), r.saveOriginalState())
                    }
                    this._lendAction(t)
                }
            }
            _deactivateAction(t) {
                if (this._isActiveAction(t)) {
                    let e = t._propertyBindings;
                    for (let n = 0, o = e.length; n !== o; ++n) {
                        let r = e[n];
                        --r.useCount === 0 && (r.restoreOriginalState(), this._takeBackBinding(r))
                    }
                    this._takeBackAction(t)
                }
            }
            _initMemoryManager() {
                this._actions = [], this._nActiveActions = 0, this._actionsByClip = {}, this._bindings = [], this._nActiveBindings = 0, this._bindingsByRootAndName = {}, this._controlInterpolants = [], this._nActiveControlInterpolants = 0;
                let t = this;
                this.stats = {
                    actions: {
                        get total() {
                            return t._actions.length
                        },
                        get inUse() {
                            return t._nActiveActions
                        }
                    },
                    bindings: {
                        get total() {
                            return t._bindings.length
                        },
                        get inUse() {
                            return t._nActiveBindings
                        }
                    },
                    controlInterpolants: {
                        get total() {
                            return t._controlInterpolants.length
                        },
                        get inUse() {
                            return t._nActiveControlInterpolants
                        }
                    }
                }
            }
            _isActiveAction(t) {
                let e = t._cacheIndex;
                return e !== null && e < this._nActiveActions
            }
            _addInactiveAction(t, e, n) {
                let o = this._actions,
                    r = this._actionsByClip,
                    s = r[e];
                if (s === void 0) s = {
                    knownActions: [t],
                    actionByRoot: {}
                }, t._byClipCacheIndex = 0, r[e] = s;
                else {
                    let a = s.knownActions;
                    t._byClipCacheIndex = a.length, a.push(t)
                }
                t._cacheIndex = o.length, o.push(t), s.actionByRoot[n] = t
            }
            _removeInactiveAction(t) {
                let e = this._actions,
                    n = e[e.length - 1],
                    o = t._cacheIndex;
                n._cacheIndex = o, e[o] = n, e.pop(), t._cacheIndex = null;
                let r = t._clip.uuid,
                    s = this._actionsByClip,
                    a = s[r],
                    p = a.knownActions,
                    f = p[p.length - 1],
                    u = t._byClipCacheIndex;
                f._byClipCacheIndex = u, p[u] = f, p.pop(), t._byClipCacheIndex = null;
                let l = a.actionByRoot,
                    c = (t._localRoot || this._root).uuid;
                delete l[c], p.length === 0 && delete s[r], this._removeInactiveBindingsForAction(t)
            }
            _removeInactiveBindingsForAction(t) {
                let e = t._propertyBindings;
                for (let n = 0, o = e.length; n !== o; ++n) {
                    let r = e[n];
                    --r.referenceCount === 0 && this._removeInactiveBinding(r)
                }
            }
            _lendAction(t) {
                let e = this._actions,
                    n = t._cacheIndex,
                    o = this._nActiveActions++,
                    r = e[o];
                t._cacheIndex = o, e[o] = t, r._cacheIndex = n, e[n] = r
            }
            _takeBackAction(t) {
                let e = this._actions,
                    n = t._cacheIndex,
                    o = --this._nActiveActions,
                    r = e[o];
                t._cacheIndex = o, e[o] = t, r._cacheIndex = n, e[n] = r
            }
            _addInactiveBinding(t, e, n) {
                let o = this._bindingsByRootAndName,
                    r = this._bindings,
                    s = o[e];
                s === void 0 && (s = {}, o[e] = s), s[n] = t, t._cacheIndex = r.length, r.push(t)
            }
            _removeInactiveBinding(t) {
                let e = this._bindings,
                    n = t.binding,
                    o = n.rootNode.uuid,
                    r = n.path,
                    s = this._bindingsByRootAndName,
                    a = s[o],
                    p = e[e.length - 1],
                    f = t._cacheIndex;
                p._cacheIndex = f, e[f] = p, e.pop(), delete a[r], Object.keys(a).length === 0 && delete s[o]
            }
            _lendBinding(t) {
                let e = this._bindings,
                    n = t._cacheIndex,
                    o = this._nActiveBindings++,
                    r = e[o];
                t._cacheIndex = o, e[o] = t, r._cacheIndex = n, e[n] = r
            }
            _takeBackBinding(t) {
                let e = this._bindings,
                    n = t._cacheIndex,
                    o = --this._nActiveBindings,
                    r = e[o];
                t._cacheIndex = o, e[o] = t, r._cacheIndex = n, e[n] = r
            }
            _lendControlInterpolant() {
                let t = this._controlInterpolants,
                    e = this._nActiveControlInterpolants++,
                    n = t[e];
                return n === void 0 && (n = new $s(new Float32Array(2), new Float32Array(2), 1, m3), n.__cacheIndex = e, t[e] = n), n
            }
            _takeBackControlInterpolant(t) {
                let e = this._controlInterpolants,
                    n = t.__cacheIndex,
                    o = --this._nActiveControlInterpolants,
                    r = e[o];
                t.__cacheIndex = o, e[o] = t, r.__cacheIndex = n, e[n] = r
            }
            clipAction(t, e, n) {
                let o = e || this._root,
                    r = o.uuid,
                    s = typeof t == "string" ? Io.findByName(o, t) : t,
                    a = s !== null ? s.uuid : t,
                    p = this._actionsByClip[a],
                    f = null;
                if (n === void 0 && (s !== null ? n = s.blendMode : n = Tf), p !== void 0) {
                    let l = p.actionByRoot[r];
                    if (l !== void 0 && l.blendMode === n) return l;
                    f = p.knownActions[0], s === null && (s = f._clip)
                }
                if (s === null) return null;
                let u = new Ep(this, s, e, n);
                return this._bindAction(u, f), this._addInactiveAction(u, a, r), u
            }
            existingAction(t, e) {
                let n = e || this._root,
                    o = n.uuid,
                    r = typeof t == "string" ? Io.findByName(n, t) : t,
                    s = r ? r.uuid : t,
                    a = this._actionsByClip[s];
                return a !== void 0 && a.actionByRoot[o] || null
            }
            stopAllAction() {
                let t = this._actions,
                    e = this._nActiveActions;
                for (let n = e - 1; n >= 0; --n) t[n].stop();
                return this
            }
            update(t) {
                t *= this.timeScale;
                let e = this._actions,
                    n = this._nActiveActions,
                    o = this.time += t,
                    r = Math.sign(t),
                    s = this._accuIndex ^= 1;
                for (let f = 0; f !== n; ++f) e[f]._update(o, t, r, s);
                let a = this._bindings,
                    p = this._nActiveBindings;
                for (let f = 0; f !== p; ++f) a[f].apply(s);
                return this
            }
            setTime(t) {
                this.time = 0;
                for (let e = 0; e < this._actions.length; e++) this._actions[e].time = 0;
                return this.update(t)
            }
            getRoot() {
                return this._root
            }
            uncacheClip(t) {
                let e = this._actions,
                    n = t.uuid,
                    o = this._actionsByClip,
                    r = o[n];
                if (r !== void 0) {
                    let s = r.knownActions;
                    for (let a = 0, p = s.length; a !== p; ++a) {
                        let f = s[a];
                        this._deactivateAction(f);
                        let u = f._cacheIndex,
                            l = e[e.length - 1];
                        f._cacheIndex = null, f._byClipCacheIndex = null, l._cacheIndex = u, e[u] = l, e.pop(), this._removeInactiveBindingsForAction(f)
                    }
                    delete o[n]
                }
            }
            uncacheRoot(t) {
                let e = t.uuid,
                    n = this._actionsByClip;
                for (let s in n) {
                    let a = n[s].actionByRoot,
                        p = a[e];
                    p !== void 0 && (this._deactivateAction(p), this._removeInactiveAction(p))
                }
                let o = this._bindingsByRootAndName,
                    r = o[e];
                if (r !== void 0)
                    for (let s in r) {
                        let a = r[s];
                        a.restoreOriginalState(), this._removeInactiveBinding(a)
                    }
            }
            uncacheAction(t, e) {
                let n = this.existingAction(t, e);
                n !== null && (this._deactivateAction(n), this._removeInactiveAction(n))
            }
        };

    function dl(i, t, e, n) {
        let o = d3(n);
        switch (e) {
            case el:
                return i * t;
            case Fp:
                return i * t / o.components * o.byteLength;
            case zp:
                return i * t / o.components * o.byteLength;
            case il:
                return i * t * 2 / o.components * o.byteLength;
            case $p:
                return i * t * 2 / o.components * o.byteLength;
            case nl:
                return i * t * 3 / o.components * o.byteLength;
            case Tn:
                return i * t * 4 / o.components * o.byteLength;
            case Wp:
                return i * t * 4 / o.components * o.byteLength;
            case Ks:
            case ta:
                return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
            case ea:
            case na:
                return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
            case Zp:
            case Qp:
                return Math.max(i, 16) * Math.max(t, 8) / 4;
            case Gp:
            case qp:
                return Math.max(i, 8) * Math.max(t, 8) / 2;
            case Xp:
            case Yp:
                return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
            case jp:
                return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
            case Jp:
                return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
            case Kp:
                return Math.floor((i + 4) / 5) * Math.floor((t + 3) / 4) * 16;
            case tf:
                return Math.floor((i + 4) / 5) * Math.floor((t + 4) / 5) * 16;
            case ef:
                return Math.floor((i + 5) / 6) * Math.floor((t + 4) / 5) * 16;
            case nf:
                return Math.floor((i + 5) / 6) * Math.floor((t + 5) / 6) * 16;
            case of:
                return Math.floor((i + 7) / 8) * Math.floor((t + 4) / 5) * 16;
            case rf:
                return Math.floor((i + 7) / 8) * Math.floor((t + 5) / 6) * 16;
            case sf:
                return Math.floor((i + 7) / 8) * Math.floor((t + 7) / 8) * 16;
            case af:
                return Math.floor((i + 9) / 10) * Math.floor((t + 4) / 5) * 16;
            case pf:
                return Math.floor((i + 9) / 10) * Math.floor((t + 5) / 6) * 16;
            case ff:
                return Math.floor((i + 9) / 10) * Math.floor((t + 7) / 8) * 16;
            case uf:
                return Math.floor((i + 9) / 10) * Math.floor((t + 9) / 10) * 16;
            case lf:
                return Math.floor((i + 11) / 12) * Math.floor((t + 9) / 10) * 16;
            case cf:
                return Math.floor((i + 11) / 12) * Math.floor((t + 11) / 12) * 16;
            case hf:
            case mf:
            case df:
                return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
            case yf:
            case gf:
                return Math.ceil(i / 4) * Math.ceil(t / 4) * 8;
            case bf:
            case wf:
                return Math.ceil(i / 4) * Math.ceil(t / 4) * 16
        }
        throw new Error(`Unable to determine texture byte length for ${e} format.`)
    }

    function d3(i) {
        switch (i) {
            case Wn:
            case ju:
                return {
                    byteLength: 1, components: 1
                };
            case Or:
            case Ju:
            case hn:
                return {
                    byteLength: 2, components: 1
                };
            case kp:
            case Hp:
                return {
                    byteLength: 2, components: 4
                };
            case Ji:
            case Bp:
            case Dn:
                return {
                    byteLength: 4, components: 1
                };
            case Ku:
            case tl:
                return {
                    byteLength: 4, components: 3
                }
        }
        throw new Error(`Unknown texture type ${i}.`)
    }
    typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", {
        detail: {
            revision: "180"
        }
    }));
    typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "180");

    function k2() {
        let i = null,
            t = !1,
            e = null,
            n = null;

        function o(r, s) {
            e(r, s), n = i.requestAnimationFrame(o)
        }
        return {
            start: function() {
                t !== !0 && e !== null && (n = i.requestAnimationFrame(o), t = !0)
            },
            stop: function() {
                i.cancelAnimationFrame(n), t = !1
            },
            setAnimationLoop: function(r) {
                e = r
            },
            setContext: function(r) {
                i = r
            }
        }
    }

    function g3(i) {
        let t = new WeakMap;

        function e(a, p) {
            let f = a.array,
                u = a.usage,
                l = f.byteLength,
                c = i.createBuffer();
            i.bindBuffer(p, c), i.bufferData(p, f, u), a.onUploadCallback();
            let h;
            if (f instanceof Float32Array) h = i.FLOAT;
            else if (typeof Float16Array < "u" && f instanceof Float16Array) h = i.HALF_FLOAT;
            else if (f instanceof Uint16Array) a.isFloat16BufferAttribute ? h = i.HALF_FLOAT : h = i.UNSIGNED_SHORT;
            else if (f instanceof Int16Array) h = i.SHORT;
            else if (f instanceof Uint32Array) h = i.UNSIGNED_INT;
            else if (f instanceof Int32Array) h = i.INT;
            else if (f instanceof Int8Array) h = i.BYTE;
            else if (f instanceof Uint8Array) h = i.UNSIGNED_BYTE;
            else if (f instanceof Uint8ClampedArray) h = i.UNSIGNED_BYTE;
            else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + f);
            return {
                buffer: c,
                type: h,
                bytesPerElement: f.BYTES_PER_ELEMENT,
                version: a.version,
                size: l
            }
        }

        function n(a, p, f) {
            let u = p.array,
                l = p.updateRanges;
            if (i.bindBuffer(f, a), l.length === 0) i.bufferSubData(f, 0, u);
            else {
                l.sort((h, y) => h.start - y.start);
                let c = 0;
                for (let h = 1; h < l.length; h++) {
                    let y = l[c],
                        g = l[h];
                    g.start <= y.start + y.count + 1 ? y.count = Math.max(y.count, g.start + g.count - y.start) : (++c, l[c] = g)
                }
                l.length = c + 1;
                for (let h = 0, y = l.length; h < y; h++) {
                    let g = l[h];
                    i.bufferSubData(f, g.start * u.BYTES_PER_ELEMENT, u, g.start, g.count)
                }
                p.clearUpdateRanges()
            }
            p.onUploadCallback()
        }

        function o(a) {
            return a.isInterleavedBufferAttribute && (a = a.data), t.get(a)
        }

        function r(a) {
            a.isInterleavedBufferAttribute && (a = a.data);
            let p = t.get(a);
            p && (i.deleteBuffer(p.buffer), t.delete(a))
        }

        function s(a, p) {
            if (a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute) {
                let u = t.get(a);
                (!u || u.version < a.version) && t.set(a, {
                    buffer: a.buffer,
                    type: a.type,
                    bytesPerElement: a.elementSize,
                    version: a.version
                });
                return
            }
            let f = t.get(a);
            if (f === void 0) t.set(a, e(a, p));
            else if (f.version < a.version) {
                if (f.size !== a.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
                n(f.buffer, a, p), f.version = a.version
            }
        }
        return {
            get: o,
            remove: r,
            update: s
        }
    }
    var b3 = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,
        w3 = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,
        E3 = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,
        x3 = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
        T3 = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,
        _3 = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,
        A3 = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,
        C3 = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,
        R3 = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,
        v3 = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,
        L3 = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,
        S3 = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,
        M3 = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,
        D3 = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,
        I3 = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,
        V3 = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,
        N3 = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,
        U3 = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,
        O3 = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,
        P3 = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,
        B3 = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,
        k3 = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,
        H3 = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,
        F3 = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,
        z3 = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,
        $3 = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,
        W3 = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,
        G3 = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,
        Z3 = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,
        q3 = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,
        Q3 = "gl_FragColor = linearToOutputTexel( gl_FragColor );",
        X3 = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,
        Y3 = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,
        j3 = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,
        J3 = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,
        K3 = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,
        t1 = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,
        e1 = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,
        n1 = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`,
        i1 = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,
        o1 = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,
        r1 = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,
        s1 = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,
        a1 = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,
        p1 = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
        f1 = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,
        u1 = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,
        l1 = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,
        c1 = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
        h1 = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,
        m1 = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
        d1 = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,
        y1 = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,
        g1 = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,
        b1 = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
        w1 = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,
        E1 = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,
        x1 = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
        T1 = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
        _1 = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,
        A1 = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,
        C1 = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`,
        R1 = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,
        v1 = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
        L1 = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,
        S1 = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,
        M1 = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,
        D1 = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,
        I1 = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
        V1 = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,
        N1 = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
        U1 = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,
        O1 = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = tbn * mapN;
	normal = dot( normal, normal ) > 1e-6 ? normalize( normal ) : normalize( vViewPosition );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,
        P1 = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
        B1 = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
        k1 = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,
        H1 = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,
        F1 = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,
        z1 = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,
        $1 = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,
        W1 = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,
        G1 = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,
        Z1 = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,
        q1 = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,
        Q1 = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
        X1 = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,
        Y1 = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,
        j1 = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,
        J1 = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,
        K1 = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,
        t0 = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,
        e0 = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,
        n0 = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,
        i0 = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,
        o0 = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,
        r0 = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,
        s0 = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,
        a0 = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,
        p0 = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,
        f0 = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,
        u0 = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,
        l0 = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,
        c0 = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,
        h0 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
        m0 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
        d0 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,
        y0 = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,
        g0 = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,
        b0 = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
        w0 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
        E0 = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
        x0 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
        T0 = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
        _0 = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,
        A0 = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,
        C0 = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,
        R0 = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,
        v0 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,
        L0 = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
        S0 = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
        M0 = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
        D0 = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,
        I0 = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
        V0 = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
        N0 = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
        U0 = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,
        O0 = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
        P0 = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,
        B0 = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,
        k0 = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
        H0 = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
        F0 = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,
        z0 = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
        $0 = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
        W0 = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
        G0 = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,
        Z0 = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
        q0 = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
        Q0 = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
        X0 = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
        Y0 = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
        Xt = {
            alphahash_fragment: b3,
            alphahash_pars_fragment: w3,
            alphamap_fragment: E3,
            alphamap_pars_fragment: x3,
            alphatest_fragment: T3,
            alphatest_pars_fragment: _3,
            aomap_fragment: A3,
            aomap_pars_fragment: C3,
            batching_pars_vertex: R3,
            batching_vertex: v3,
            begin_vertex: L3,
            beginnormal_vertex: S3,
            bsdfs: M3,
            iridescence_fragment: D3,
            bumpmap_pars_fragment: I3,
            clipping_planes_fragment: V3,
            clipping_planes_pars_fragment: N3,
            clipping_planes_pars_vertex: U3,
            clipping_planes_vertex: O3,
            color_fragment: P3,
            color_pars_fragment: B3,
            color_pars_vertex: k3,
            color_vertex: H3,
            common: F3,
            cube_uv_reflection_fragment: z3,
            defaultnormal_vertex: $3,
            displacementmap_pars_vertex: W3,
            displacementmap_vertex: G3,
            emissivemap_fragment: Z3,
            emissivemap_pars_fragment: q3,
            colorspace_fragment: Q3,
            colorspace_pars_fragment: X3,
            envmap_fragment: Y3,
            envmap_common_pars_fragment: j3,
            envmap_pars_fragment: J3,
            envmap_pars_vertex: K3,
            envmap_physical_pars_fragment: u1,
            envmap_vertex: t1,
            fog_vertex: e1,
            fog_pars_vertex: n1,
            fog_fragment: i1,
            fog_pars_fragment: o1,
            gradientmap_pars_fragment: r1,
            lightmap_pars_fragment: s1,
            lights_lambert_fragment: a1,
            lights_lambert_pars_fragment: p1,
            lights_pars_begin: f1,
            lights_toon_fragment: l1,
            lights_toon_pars_fragment: c1,
            lights_phong_fragment: h1,
            lights_phong_pars_fragment: m1,
            lights_physical_fragment: d1,
            lights_physical_pars_fragment: y1,
            lights_fragment_begin: g1,
            lights_fragment_maps: b1,
            lights_fragment_end: w1,
            logdepthbuf_fragment: E1,
            logdepthbuf_pars_fragment: x1,
            logdepthbuf_pars_vertex: T1,
            logdepthbuf_vertex: _1,
            map_fragment: A1,
            map_pars_fragment: C1,
            map_particle_fragment: R1,
            map_particle_pars_fragment: v1,
            metalnessmap_fragment: L1,
            metalnessmap_pars_fragment: S1,
            morphinstance_vertex: M1,
            morphcolor_vertex: D1,
            morphnormal_vertex: I1,
            morphtarget_pars_vertex: V1,
            morphtarget_vertex: N1,
            normal_fragment_begin: U1,
            normal_fragment_maps: O1,
            normal_pars_fragment: P1,
            normal_pars_vertex: B1,
            normal_vertex: k1,
            normalmap_pars_fragment: H1,
            clearcoat_normal_fragment_begin: F1,
            clearcoat_normal_fragment_maps: z1,
            clearcoat_pars_fragment: $1,
            iridescence_pars_fragment: W1,
            opaque_fragment: G1,
            packing: Z1,
            premultiplied_alpha_fragment: q1,
            project_vertex: Q1,
            dithering_fragment: X1,
            dithering_pars_fragment: Y1,
            roughnessmap_fragment: j1,
            roughnessmap_pars_fragment: J1,
            shadowmap_pars_fragment: K1,
            shadowmap_pars_vertex: t0,
            shadowmap_vertex: e0,
            shadowmask_pars_fragment: n0,
            skinbase_vertex: i0,
            skinning_pars_vertex: o0,
            skinning_vertex: r0,
            skinnormal_vertex: s0,
            specularmap_fragment: a0,
            specularmap_pars_fragment: p0,
            tonemapping_fragment: f0,
            tonemapping_pars_fragment: u0,
            transmission_fragment: l0,
            transmission_pars_fragment: c0,
            uv_pars_fragment: h0,
            uv_pars_vertex: m0,
            uv_vertex: d0,
            worldpos_vertex: y0,
            background_vert: g0,
            background_frag: b0,
            backgroundCube_vert: w0,
            backgroundCube_frag: E0,
            cube_vert: x0,
            cube_frag: T0,
            depth_vert: _0,
            depth_frag: A0,
            distanceRGBA_vert: C0,
            distanceRGBA_frag: R0,
            equirect_vert: v0,
            equirect_frag: L0,
            linedashed_vert: S0,
            linedashed_frag: M0,
            meshbasic_vert: D0,
            meshbasic_frag: I0,
            meshlambert_vert: V0,
            meshlambert_frag: N0,
            meshmatcap_vert: U0,
            meshmatcap_frag: O0,
            meshnormal_vert: P0,
            meshnormal_frag: B0,
            meshphong_vert: k0,
            meshphong_frag: H0,
            meshphysical_vert: F0,
            meshphysical_frag: z0,
            meshtoon_vert: $0,
            meshtoon_frag: W0,
            points_vert: G0,
            points_frag: Z0,
            shadow_vert: q0,
            shadow_frag: Q0,
            sprite_vert: X0,
            sprite_frag: Y0
        },
        mt = {
            common: {
                diffuse: {
                    value: new yt(16777215)
                },
                opacity: {
                    value: 1
                },
                map: {
                    value: null
                },
                mapTransform: {
                    value: new Zt
                },
                alphaMap: {
                    value: null
                },
                alphaMapTransform: {
                    value: new Zt
                },
                alphaTest: {
                    value: 0
                }
            },
            specularmap: {
                specularMap: {
                    value: null
                },
                specularMapTransform: {
                    value: new Zt
                }
            },
            envmap: {
                envMap: {
                    value: null
                },
                envMapRotation: {
                    value: new Zt
                },
                flipEnvMap: {
                    value: -1
                },
                reflectivity: {
                    value: 1
                },
                ior: {
                    value: 1.5
                },
                refractionRatio: {
                    value: .98
                }
            },
            aomap: {
                aoMap: {
                    value: null
                },
                aoMapIntensity: {
                    value: 1
                },
                aoMapTransform: {
                    value: new Zt
                }
            },
            lightmap: {
                lightMap: {
                    value: null
                },
                lightMapIntensity: {
                    value: 1
                },
                lightMapTransform: {
                    value: new Zt
                }
            },
            bumpmap: {
                bumpMap: {
                    value: null
                },
                bumpMapTransform: {
                    value: new Zt
                },
                bumpScale: {
                    value: 1
                }
            },
            normalmap: {
                normalMap: {
                    value: null
                },
                normalMapTransform: {
                    value: new Zt
                },
                normalScale: {
                    value: new at(1, 1)
                }
            },
            displacementmap: {
                displacementMap: {
                    value: null
                },
                displacementMapTransform: {
                    value: new Zt
                },
                displacementScale: {
                    value: 1
                },
                displacementBias: {
                    value: 0
                }
            },
            emissivemap: {
                emissiveMap: {
                    value: null
                },
                emissiveMapTransform: {
                    value: new Zt
                }
            },
            metalnessmap: {
                metalnessMap: {
                    value: null
                },
                metalnessMapTransform: {
                    value: new Zt
                }
            },
            roughnessmap: {
                roughnessMap: {
                    value: null
                },
                roughnessMapTransform: {
                    value: new Zt
                }
            },
            gradientmap: {
                gradientMap: {
                    value: null
                }
            },
            fog: {
                fogDensity: {
                    value: 25e-5
                },
                fogNear: {
                    value: 1
                },
                fogFar: {
                    value: 2e3
                },
                fogColor: {
                    value: new yt(16777215)
                }
            },
            lights: {
                ambientLightColor: {
                    value: []
                },
                lightProbe: {
                    value: []
                },
                directionalLights: {
                    value: [],
                    properties: {
                        direction: {},
                        color: {}
                    }
                },
                directionalLightShadows: {
                    value: [],
                    properties: {
                        shadowIntensity: 1,
                        shadowBias: {},
                        shadowNormalBias: {},
                        shadowRadius: {},
                        shadowMapSize: {}
                    }
                },
                directionalShadowMap: {
                    value: []
                },
                directionalShadowMatrix: {
                    value: []
                },
                spotLights: {
                    value: [],
                    properties: {
                        color: {},
                        position: {},
                        direction: {},
                        distance: {},
                        coneCos: {},
                        penumbraCos: {},
                        decay: {}
                    }
                },
                spotLightShadows: {
                    value: [],
                    properties: {
                        shadowIntensity: 1,
                        shadowBias: {},
                        shadowNormalBias: {},
                        shadowRadius: {},
                        shadowMapSize: {}
                    }
                },
                spotLightMap: {
                    value: []
                },
                spotShadowMap: {
                    value: []
                },
                spotLightMatrix: {
                    value: []
                },
                pointLights: {
                    value: [],
                    properties: {
                        color: {},
                        position: {},
                        decay: {},
                        distance: {}
                    }
                },
                pointLightShadows: {
                    value: [],
                    properties: {
                        shadowIntensity: 1,
                        shadowBias: {},
                        shadowNormalBias: {},
                        shadowRadius: {},
                        shadowMapSize: {},
                        shadowCameraNear: {},
                        shadowCameraFar: {}
                    }
                },
                pointShadowMap: {
                    value: []
                },
                pointShadowMatrix: {
                    value: []
                },
                hemisphereLights: {
                    value: [],
                    properties: {
                        direction: {},
                        skyColor: {},
                        groundColor: {}
                    }
                },
                rectAreaLights: {
                    value: [],
                    properties: {
                        color: {},
                        position: {},
                        width: {},
                        height: {}
                    }
                },
                ltc_1: {
                    value: null
                },
                ltc_2: {
                    value: null
                }
            },
            points: {
                diffuse: {
                    value: new yt(16777215)
                },
                opacity: {
                    value: 1
                },
                size: {
                    value: 1
                },
                scale: {
                    value: 1
                },
                map: {
                    value: null
                },
                alphaMap: {
                    value: null
                },
                alphaMapTransform: {
                    value: new Zt
                },
                alphaTest: {
                    value: 0
                },
                uvTransform: {
                    value: new Zt
                }
            },
            sprite: {
                diffuse: {
                    value: new yt(16777215)
                },
                opacity: {
                    value: 1
                },
                center: {
                    value: new at(.5, .5)
                },
                rotation: {
                    value: 0
                },
                map: {
                    value: null
                },
                mapTransform: {
                    value: new Zt
                },
                alphaMap: {
                    value: null
                },
                alphaMapTransform: {
                    value: new Zt
                },
                alphaTest: {
                    value: 0
                }
            }
        },
        pi = {
            basic: {
                uniforms: Ke([mt.common, mt.specularmap, mt.envmap, mt.aomap, mt.lightmap, mt.fog]),
                vertexShader: Xt.meshbasic_vert,
                fragmentShader: Xt.meshbasic_frag
            },
            lambert: {
                uniforms: Ke([mt.common, mt.specularmap, mt.envmap, mt.aomap, mt.lightmap, mt.emissivemap, mt.bumpmap, mt.normalmap, mt.displacementmap, mt.fog, mt.lights, {
                    emissive: {
                        value: new yt(0)
                    }
                }]),
                vertexShader: Xt.meshlambert_vert,
                fragmentShader: Xt.meshlambert_frag
            },
            phong: {
                uniforms: Ke([mt.common, mt.specularmap, mt.envmap, mt.aomap, mt.lightmap, mt.emissivemap, mt.bumpmap, mt.normalmap, mt.displacementmap, mt.fog, mt.lights, {
                    emissive: {
                        value: new yt(0)
                    },
                    specular: {
                        value: new yt(1118481)
                    },
                    shininess: {
                        value: 30
                    }
                }]),
                vertexShader: Xt.meshphong_vert,
                fragmentShader: Xt.meshphong_frag
            },
            standard: {
                uniforms: Ke([mt.common, mt.envmap, mt.aomap, mt.lightmap, mt.emissivemap, mt.bumpmap, mt.normalmap, mt.displacementmap, mt.roughnessmap, mt.metalnessmap, mt.fog, mt.lights, {
                    emissive: {
                        value: new yt(0)
                    },
                    roughness: {
                        value: 1
                    },
                    metalness: {
                        value: 0
                    },
                    envMapIntensity: {
                        value: 1
                    }
                }]),
                vertexShader: Xt.meshphysical_vert,
                fragmentShader: Xt.meshphysical_frag
            },
            toon: {
                uniforms: Ke([mt.common, mt.aomap, mt.lightmap, mt.emissivemap, mt.bumpmap, mt.normalmap, mt.displacementmap, mt.gradientmap, mt.fog, mt.lights, {
                    emissive: {
                        value: new yt(0)
                    }
                }]),
                vertexShader: Xt.meshtoon_vert,
                fragmentShader: Xt.meshtoon_frag
            },
            matcap: {
                uniforms: Ke([mt.common, mt.bumpmap, mt.normalmap, mt.displacementmap, mt.fog, {
                    matcap: {
                        value: null
                    }
                }]),
                vertexShader: Xt.meshmatcap_vert,
                fragmentShader: Xt.meshmatcap_frag
            },
            points: {
                uniforms: Ke([mt.points, mt.fog]),
                vertexShader: Xt.points_vert,
                fragmentShader: Xt.points_frag
            },
            dashed: {
                uniforms: Ke([mt.common, mt.fog, {
                    scale: {
                        value: 1
                    },
                    dashSize: {
                        value: 1
                    },
                    totalSize: {
                        value: 2
                    }
                }]),
                vertexShader: Xt.linedashed_vert,
                fragmentShader: Xt.linedashed_frag
            },
            depth: {
                uniforms: Ke([mt.common, mt.displacementmap]),
                vertexShader: Xt.depth_vert,
                fragmentShader: Xt.depth_frag
            },
            normal: {
                uniforms: Ke([mt.common, mt.bumpmap, mt.normalmap, mt.displacementmap, {
                    opacity: {
                        value: 1
                    }
                }]),
                vertexShader: Xt.meshnormal_vert,
                fragmentShader: Xt.meshnormal_frag
            },
            sprite: {
                uniforms: Ke([mt.sprite, mt.fog]),
                vertexShader: Xt.sprite_vert,
                fragmentShader: Xt.sprite_frag
            },
            background: {
                uniforms: {
                    uvTransform: {
                        value: new Zt
                    },
                    t2D: {
                        value: null
                    },
                    backgroundIntensity: {
                        value: 1
                    }
                },
                vertexShader: Xt.background_vert,
                fragmentShader: Xt.background_frag
            },
            backgroundCube: {
                uniforms: {
                    envMap: {
                        value: null
                    },
                    flipEnvMap: {
                        value: -1
                    },
                    backgroundBlurriness: {
                        value: 0
                    },
                    backgroundIntensity: {
                        value: 1
                    },
                    backgroundRotation: {
                        value: new Zt
                    }
                },
                vertexShader: Xt.backgroundCube_vert,
                fragmentShader: Xt.backgroundCube_frag
            },
            cube: {
                uniforms: {
                    tCube: {
                        value: null
                    },
                    tFlip: {
                        value: -1
                    },
                    opacity: {
                        value: 1
                    }
                },
                vertexShader: Xt.cube_vert,
                fragmentShader: Xt.cube_frag
            },
            equirect: {
                uniforms: {
                    tEquirect: {
                        value: null
                    }
                },
                vertexShader: Xt.equirect_vert,
                fragmentShader: Xt.equirect_frag
            },
            distanceRGBA: {
                uniforms: Ke([mt.common, mt.displacementmap, {
                    referencePosition: {
                        value: new D
                    },
                    nearDistance: {
                        value: 1
                    },
                    farDistance: {
                        value: 1e3
                    }
                }]),
                vertexShader: Xt.distanceRGBA_vert,
                fragmentShader: Xt.distanceRGBA_frag
            },
            shadow: {
                uniforms: Ke([mt.lights, mt.fog, {
                    color: {
                        value: new yt(0)
                    },
                    opacity: {
                        value: 1
                    }
                }]),
                vertexShader: Xt.shadow_vert,
                fragmentShader: Xt.shadow_frag
            }
        };
    pi.physical = {
        uniforms: Ke([pi.standard.uniforms, {
            clearcoat: {
                value: 0
            },
            clearcoatMap: {
                value: null
            },
            clearcoatMapTransform: {
                value: new Zt
            },
            clearcoatNormalMap: {
                value: null
            },
            clearcoatNormalMapTransform: {
                value: new Zt
            },
            clearcoatNormalScale: {
                value: new at(1, 1)
            },
            clearcoatRoughness: {
                value: 0
            },
            clearcoatRoughnessMap: {
                value: null
            },
            clearcoatRoughnessMapTransform: {
                value: new Zt
            },
            dispersion: {
                value: 0
            },
            iridescence: {
                value: 0
            },
            iridescenceMap: {
                value: null
            },
            iridescenceMapTransform: {
                value: new Zt
            },
            iridescenceIOR: {
                value: 1.3
            },
            iridescenceThicknessMinimum: {
                value: 100
            },
            iridescenceThicknessMaximum: {
                value: 400
            },
            iridescenceThicknessMap: {
                value: null
            },
            iridescenceThicknessMapTransform: {
                value: new Zt
            },
            sheen: {
                value: 0
            },
            sheenColor: {
                value: new yt(0)
            },
            sheenColorMap: {
                value: null
            },
            sheenColorMapTransform: {
                value: new Zt
            },
            sheenRoughness: {
                value: 1
            },
            sheenRoughnessMap: {
                value: null
            },
            sheenRoughnessMapTransform: {
                value: new Zt
            },
            transmission: {
                value: 0
            },
            transmissionMap: {
                value: null
            },
            transmissionMapTransform: {
                value: new Zt
            },
            transmissionSamplerSize: {
                value: new at
            },
            transmissionSamplerMap: {
                value: null
            },
            thickness: {
                value: 0
            },
            thicknessMap: {
                value: null
            },
            thicknessMapTransform: {
                value: new Zt
            },
            attenuationDistance: {
                value: 0
            },
            attenuationColor: {
                value: new yt(0)
            },
            specularColor: {
                value: new yt(1, 1, 1)
            },
            specularColorMap: {
                value: null
            },
            specularColorMapTransform: {
                value: new Zt
            },
            specularIntensity: {
                value: 1
            },
            specularIntensityMap: {
                value: null
            },
            specularIntensityMapTransform: {
                value: new Zt
            },
            anisotropyVector: {
                value: new at
            },
            anisotropyMap: {
                value: null
            },
            anisotropyMapTransform: {
                value: new Zt
            }
        }]),
        vertexShader: Xt.meshphysical_vert,
        fragmentShader: Xt.meshphysical_frag
    };
    var Af = {
            r: 0,
            b: 0,
            g: 0
        },
        ko = new Je,
        j0 = new kt;

    function J0(i, t, e, n, o, r, s) {
        let a = new yt(0),
            p = r === !0 ? 0 : 1,
            f, u, l = null,
            c = 0,
            h = null;

        function y(E) {
            let b = E.isScene === !0 ? E.background : null;
            return b && b.isTexture && (b = (E.backgroundBlurriness > 0 ? e : t).get(b)), b
        }

        function g(E) {
            let b = !1,
                S = y(E);
            S === null ? m(a, p) : S && S.isColor && (m(S, 1), b = !0);
            let v = i.xr.getEnvironmentBlendMode();
            v === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, s) : v === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, s), (i.autoClear || b) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil))
        }

        function d(E, b) {
            let S = y(b);
            S && (S.isCubeTexture || S.mapping === Js) ? (u === void 0 && (u = new $t(new Ai(1, 1, 1), new we({
                name: "BackgroundCubeMaterial",
                uniforms: Bo(pi.backgroundCube.uniforms),
                vertexShader: pi.backgroundCube.vertexShader,
                fragmentShader: pi.backgroundCube.fragmentShader,
                side: on,
                depthTest: !1,
                depthWrite: !1,
                fog: !1,
                allowOverride: !1
            })), u.geometry.deleteAttribute("normal"), u.geometry.deleteAttribute("uv"), u.onBeforeRender = function(v, L, I) {
                this.matrixWorld.copyPosition(I.matrixWorld)
            }, Object.defineProperty(u.material, "envMap", {
                get: function() {
                    return this.uniforms.envMap.value
                }
            }), o.update(u)), ko.copy(b.backgroundRotation), ko.x *= -1, ko.y *= -1, ko.z *= -1, S.isCubeTexture && S.isRenderTargetTexture === !1 && (ko.y *= -1, ko.z *= -1), u.material.uniforms.envMap.value = S, u.material.uniforms.flipEnvMap.value = S.isCubeTexture && S.isRenderTargetTexture === !1 ? -1 : 1, u.material.uniforms.backgroundBlurriness.value = b.backgroundBlurriness, u.material.uniforms.backgroundIntensity.value = b.backgroundIntensity, u.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(ko)), u.material.toneMapped = jt.getTransfer(S.colorSpace) !== fe, (l !== S || c !== S.version || h !== i.toneMapping) && (u.material.needsUpdate = !0, l = S, c = S.version, h = i.toneMapping), u.layers.enableAll(), E.unshift(u, u.geometry, u.material, 0, 0, null)) : S && S.isTexture && (f === void 0 && (f = new $t(new ni(2, 2), new we({
                name: "BackgroundMaterial",
                uniforms: Bo(pi.background.uniforms),
                vertexShader: pi.background.vertexShader,
                fragmentShader: pi.background.fragmentShader,
                side: Fn,
                depthTest: !1,
                depthWrite: !1,
                fog: !1,
                allowOverride: !1
            })), f.geometry.deleteAttribute("normal"), Object.defineProperty(f.material, "map", {
                get: function() {
                    return this.uniforms.t2D.value
                }
            }), o.update(f)), f.material.uniforms.t2D.value = S, f.material.uniforms.backgroundIntensity.value = b.backgroundIntensity, f.material.toneMapped = jt.getTransfer(S.colorSpace) !== fe, S.matrixAutoUpdate === !0 && S.updateMatrix(), f.material.uniforms.uvTransform.value.copy(S.matrix), (l !== S || c !== S.version || h !== i.toneMapping) && (f.material.needsUpdate = !0, l = S, c = S.version, h = i.toneMapping), f.layers.enableAll(), E.unshift(f, f.geometry, f.material, 0, 0, null))
        }

        function m(E, b) {
            E.getRGB(Af, ll(i)), n.buffers.color.setClear(Af.r, Af.g, Af.b, b, s)
        }

        function x() {
            u !== void 0 && (u.geometry.dispose(), u.material.dispose(), u = void 0), f !== void 0 && (f.geometry.dispose(), f.material.dispose(), f = void 0)
        }
        return {
            getClearColor: function() {
                return a
            },
            setClearColor: function(E, b = 1) {
                a.set(E), p = b, m(a, p)
            },
            getClearAlpha: function() {
                return p
            },
            setClearAlpha: function(E) {
                p = E, m(a, p)
            },
            render: g,
            addToRenderList: d,
            dispose: x
        }
    }

    function K0(i, t) {
        let e = i.getParameter(i.MAX_VERTEX_ATTRIBS),
            n = {},
            o = c(null),
            r = o,
            s = !1;

        function a(_, V, O, H, W) {
            let Q = !1,
                Z = l(H, O, V);
            r !== Z && (r = Z, f(r.object)), Q = h(_, H, O, W), Q && y(_, H, O, W), W !== null && t.update(W, i.ELEMENT_ARRAY_BUFFER), (Q || s) && (s = !1, b(_, V, O, H), W !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, t.get(W).buffer))
        }

        function p() {
            return i.createVertexArray()
        }

        function f(_) {
            return i.bindVertexArray(_)
        }

        function u(_) {
            return i.deleteVertexArray(_)
        }

        function l(_, V, O) {
            let H = O.wireframe === !0,
                W = n[_.id];
            W === void 0 && (W = {}, n[_.id] = W);
            let Q = W[V.id];
            Q === void 0 && (Q = {}, W[V.id] = Q);
            let Z = Q[H];
            return Z === void 0 && (Z = c(p()), Q[H] = Z), Z
        }

        function c(_) {
            let V = [],
                O = [],
                H = [];
            for (let W = 0; W < e; W++) V[W] = 0, O[W] = 0, H[W] = 0;
            return {
                geometry: null,
                program: null,
                wireframe: !1,
                newAttributes: V,
                enabledAttributes: O,
                attributeDivisors: H,
                object: _,
                attributes: {},
                index: null
            }
        }

        function h(_, V, O, H) {
            let W = r.attributes,
                Q = V.attributes,
                Z = 0,
                pt = O.getAttributes();
            for (let $ in pt)
                if (pt[$].location >= 0) {
                    let J = W[$],
                        Rt = Q[$];
                    if (Rt === void 0 && ($ === "instanceMatrix" && _.instanceMatrix && (Rt = _.instanceMatrix), $ === "instanceColor" && _.instanceColor && (Rt = _.instanceColor)), J === void 0 || J.attribute !== Rt || Rt && J.data !== Rt.data) return !0;
                    Z++
                } return r.attributesNum !== Z || r.index !== H
        }

        function y(_, V, O, H) {
            let W = {},
                Q = V.attributes,
                Z = 0,
                pt = O.getAttributes();
            for (let $ in pt)
                if (pt[$].location >= 0) {
                    let J = Q[$];
                    J === void 0 && ($ === "instanceMatrix" && _.instanceMatrix && (J = _.instanceMatrix), $ === "instanceColor" && _.instanceColor && (J = _.instanceColor));
                    let Rt = {};
                    Rt.attribute = J, J && J.data && (Rt.data = J.data), W[$] = Rt, Z++
                } r.attributes = W, r.attributesNum = Z, r.index = H
        }

        function g() {
            let _ = r.newAttributes;
            for (let V = 0, O = _.length; V < O; V++) _[V] = 0
        }

        function d(_) {
            m(_, 0)
        }

        function m(_, V) {
            let O = r.newAttributes,
                H = r.enabledAttributes,
                W = r.attributeDivisors;
            O[_] = 1, H[_] === 0 && (i.enableVertexAttribArray(_), H[_] = 1), W[_] !== V && (i.vertexAttribDivisor(_, V), W[_] = V)
        }

        function x() {
            let _ = r.newAttributes,
                V = r.enabledAttributes;
            for (let O = 0, H = V.length; O < H; O++) V[O] !== _[O] && (i.disableVertexAttribArray(O), V[O] = 0)
        }

        function E(_, V, O, H, W, Q, Z) {
            Z === !0 ? i.vertexAttribIPointer(_, V, O, W, Q) : i.vertexAttribPointer(_, V, O, H, W, Q)
        }

        function b(_, V, O, H) {
            g();
            let W = H.attributes,
                Q = O.getAttributes(),
                Z = V.defaultAttributeValues;
            for (let pt in Q) {
                let $ = Q[pt];
                if ($.location >= 0) {
                    let tt = W[pt];
                    if (tt === void 0 && (pt === "instanceMatrix" && _.instanceMatrix && (tt = _.instanceMatrix), pt === "instanceColor" && _.instanceColor && (tt = _.instanceColor)), tt !== void 0) {
                        let J = tt.normalized,
                            Rt = tt.itemSize,
                            Gt = t.get(tt);
                        if (Gt === void 0) continue;
                        let pe = Gt.buffer,
                            me = Gt.type,
                            ie = Gt.bytesPerElement,
                            X = me === i.INT || me === i.UNSIGNED_INT || tt.gpuType === Bp;
                        if (tt.isInterleavedBufferAttribute) {
                            let j = tt.data,
                                Et = j.stride,
                                vt = tt.offset;
                            if (j.isInstancedInterleavedBuffer) {
                                for (let Ct = 0; Ct < $.locationSize; Ct++) m($.location + Ct, j.meshPerAttribute);
                                _.isInstancedMesh !== !0 && H._maxInstanceCount === void 0 && (H._maxInstanceCount = j.meshPerAttribute * j.count)
                            } else
                                for (let Ct = 0; Ct < $.locationSize; Ct++) d($.location + Ct);
                            i.bindBuffer(i.ARRAY_BUFFER, pe);
                            for (let Ct = 0; Ct < $.locationSize; Ct++) E($.location + Ct, Rt / $.locationSize, me, J, Et * ie, (vt + Rt / $.locationSize * Ct) * ie, X)
                        } else {
                            if (tt.isInstancedBufferAttribute) {
                                for (let j = 0; j < $.locationSize; j++) m($.location + j, tt.meshPerAttribute);
                                _.isInstancedMesh !== !0 && H._maxInstanceCount === void 0 && (H._maxInstanceCount = tt.meshPerAttribute * tt.count)
                            } else
                                for (let j = 0; j < $.locationSize; j++) d($.location + j);
                            i.bindBuffer(i.ARRAY_BUFFER, pe);
                            for (let j = 0; j < $.locationSize; j++) E($.location + j, Rt / $.locationSize, me, J, Rt * ie, Rt / $.locationSize * j * ie, X)
                        }
                    } else if (Z !== void 0) {
                        let J = Z[pt];
                        if (J !== void 0) switch (J.length) {
                            case 2:
                                i.vertexAttrib2fv($.location, J);
                                break;
                            case 3:
                                i.vertexAttrib3fv($.location, J);
                                break;
                            case 4:
                                i.vertexAttrib4fv($.location, J);
                                break;
                            default:
                                i.vertexAttrib1fv($.location, J)
                        }
                    }
                }
            }
            x()
        }

        function S() {
            I();
            for (let _ in n) {
                let V = n[_];
                for (let O in V) {
                    let H = V[O];
                    for (let W in H) u(H[W].object), delete H[W];
                    delete V[O]
                }
                delete n[_]
            }
        }

        function v(_) {
            if (n[_.id] === void 0) return;
            let V = n[_.id];
            for (let O in V) {
                let H = V[O];
                for (let W in H) u(H[W].object), delete H[W];
                delete V[O]
            }
            delete n[_.id]
        }

        function L(_) {
            for (let V in n) {
                let O = n[V];
                if (O[_.id] === void 0) continue;
                let H = O[_.id];
                for (let W in H) u(H[W].object), delete H[W];
                delete O[_.id]
            }
        }

        function I() {
            C(), s = !0, r !== o && (r = o, f(r.object))
        }

        function C() {
            o.geometry = null, o.program = null, o.wireframe = !1
        }
        return {
            setup: a,
            reset: I,
            resetDefaultState: C,
            dispose: S,
            releaseStatesOfGeometry: v,
            releaseStatesOfProgram: L,
            initAttributes: g,
            enableAttribute: d,
            disableUnusedAttributes: x
        }
    }

    function ty(i, t, e) {
        let n;

        function o(f) {
            n = f
        }

        function r(f, u) {
            i.drawArrays(n, f, u), e.update(u, n, 1)
        }

        function s(f, u, l) {
            l !== 0 && (i.drawArraysInstanced(n, f, u, l), e.update(u, n, l))
        }

        function a(f, u, l) {
            if (l === 0) return;
            t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, f, 0, u, 0, l);
            let h = 0;
            for (let y = 0; y < l; y++) h += u[y];
            e.update(h, n, 1)
        }

        function p(f, u, l, c) {
            if (l === 0) return;
            let h = t.get("WEBGL_multi_draw");
            if (h === null)
                for (let y = 0; y < f.length; y++) s(f[y], u[y], c[y]);
            else {
                h.multiDrawArraysInstancedWEBGL(n, f, 0, u, 0, c, 0, l);
                let y = 0;
                for (let g = 0; g < l; g++) y += u[g] * c[g];
                e.update(y, n, 1)
            }
        }
        this.setMode = o, this.render = r, this.renderInstances = s, this.renderMultiDraw = a, this.renderMultiDrawInstances = p
    }

    function ey(i, t, e, n) {
        let o;

        function r() {
            if (o !== void 0) return o;
            if (t.has("EXT_texture_filter_anisotropic") === !0) {
                let L = t.get("EXT_texture_filter_anisotropic");
                o = i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)
            } else o = 0;
            return o
        }

        function s(L) {
            return !(L !== Tn && n.convert(L) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))
        }

        function a(L) {
            let I = L === hn && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
            return !(L !== Wn && n.convert(L) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) && L !== Dn && !I)
        }

        function p(L) {
            if (L === "highp") {
                if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0) return "highp";
                L = "mediump"
            }
            return L === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp"
        }
        let f = e.precision !== void 0 ? e.precision : "highp",
            u = p(f);
        u !== f && (console.warn("THREE.WebGLRenderer:", f, "not supported, using", u, "instead."), f = u);
        let l = e.logarithmicDepthBuffer === !0,
            c = e.reversedDepthBuffer === !0 && t.has("EXT_clip_control"),
            h = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),
            y = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
            g = i.getParameter(i.MAX_TEXTURE_SIZE),
            d = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),
            m = i.getParameter(i.MAX_VERTEX_ATTRIBS),
            x = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),
            E = i.getParameter(i.MAX_VARYING_VECTORS),
            b = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),
            S = y > 0,
            v = i.getParameter(i.MAX_SAMPLES);
        return {
            isWebGL2: !0,
            getMaxAnisotropy: r,
            getMaxPrecision: p,
            textureFormatReadable: s,
            textureTypeReadable: a,
            precision: f,
            logarithmicDepthBuffer: l,
            reversedDepthBuffer: c,
            maxTextures: h,
            maxVertexTextures: y,
            maxTextureSize: g,
            maxCubemapSize: d,
            maxAttributes: m,
            maxVertexUniforms: x,
            maxVaryings: E,
            maxFragmentUniforms: b,
            vertexTextures: S,
            maxSamples: v
        }
    }

    function ny(i) {
        let t = this,
            e = null,
            n = 0,
            o = !1,
            r = !1,
            s = new Xn,
            a = new Zt,
            p = {
                value: null,
                needsUpdate: !1
            };
        this.uniform = p, this.numPlanes = 0, this.numIntersection = 0, this.init = function(l, c) {
            let h = l.length !== 0 || c || n !== 0 || o;
            return o = c, n = l.length, h
        }, this.beginShadows = function() {
            r = !0, u(null)
        }, this.endShadows = function() {
            r = !1
        }, this.setGlobalState = function(l, c) {
            e = u(l, c, 0)
        }, this.setState = function(l, c, h) {
            let y = l.clippingPlanes,
                g = l.clipIntersection,
                d = l.clipShadows,
                m = i.get(l);
            if (!o || y === null || y.length === 0 || r && !d) r ? u(null) : f();
            else {
                let x = r ? 0 : n,
                    E = x * 4,
                    b = m.clippingState || null;
                p.value = b, b = u(y, c, E, h);
                for (let S = 0; S !== E; ++S) b[S] = e[S];
                m.clippingState = b, this.numIntersection = g ? this.numPlanes : 0, this.numPlanes += x
            }
        };

        function f() {
            p.value !== e && (p.value = e, p.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0
        }

        function u(l, c, h, y) {
            let g = l !== null ? l.length : 0,
                d = null;
            if (g !== 0) {
                if (d = p.value, y !== !0 || d === null) {
                    let m = h + g * 4,
                        x = c.matrixWorldInverse;
                    a.getNormalMatrix(x), (d === null || d.length < m) && (d = new Float32Array(m));
                    for (let E = 0, b = h; E !== g; ++E, b += 4) s.copy(l[E]).applyMatrix4(x, a), s.normal.toArray(d, b), d[b + 3] = s.constant
                }
                p.value = d, p.needsUpdate = !0
            }
            return t.numPlanes = g, t.numIntersection = 0, d
        }
    }

    function iy(i) {
        let t = new WeakMap;

        function e(s, a) {
            return a === Up ? s.mapping = Uo : a === Op && (s.mapping = Oo), s
        }

        function n(s) {
            if (s && s.isTexture) {
                let a = s.mapping;
                if (a === Up || a === Op)
                    if (t.has(s)) {
                        let p = t.get(s).texture;
                        return e(p, s.mapping)
                    } else {
                        let p = s.image;
                        if (p && p.height > 0) {
                            let f = new np(p.height);
                            return f.fromEquirectangularTexture(i, s), t.set(s, f), s.addEventListener("dispose", o), e(f.texture, s.mapping)
                        } else return null
                    }
            }
            return s
        }

        function o(s) {
            let a = s.target;
            a.removeEventListener("dispose", o);
            let p = t.get(a);
            p !== void 0 && (t.delete(a), p.dispose())
        }

        function r() {
            t = new WeakMap
        }
        return {
            get: n,
            dispose: r
        }
    }
    var Fr = 4,
        y2 = [.125, .215, .35, .446, .526, .582],
        zo = 20,
        yl = new Si,
        g2 = new yt,
        gl = null,
        bl = 0,
        wl = 0,
        El = !1,
        Fo = (1 + Math.sqrt(5)) / 2,
        Hr = 1 / Fo,
        b2 = [new D(-Fo, Hr, 0), new D(Fo, Hr, 0), new D(-Hr, 0, Fo), new D(Hr, 0, Fo), new D(0, Fo, -Hr), new D(0, Fo, Hr), new D(-1, 1, -1), new D(1, 1, -1), new D(-1, 1, 1), new D(1, 1, 1)],
        oy = new D,
        vf = class {
            constructor(t) {
                this._renderer = t, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial)
            }
            fromScene(t, e = 0, n = .1, o = 100, r = {}) {
                let {
                    size: s = 256,
                    position: a = oy
                } = r;
                gl = this._renderer.getRenderTarget(), bl = this._renderer.getActiveCubeFace(), wl = this._renderer.getActiveMipmapLevel(), El = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(s);
                let p = this._allocateTargets();
                return p.depthBuffer = !0, this._sceneToCubeUV(t, n, o, p, a), e > 0 && this._blur(p, 0, 0, e), this._applyPMREM(p), this._cleanup(p), p
            }
            fromEquirectangular(t, e = null) {
                return this._fromTexture(t, e)
            }
            fromCubemap(t, e = null) {
                return this._fromTexture(t, e)
            }
            compileCubemapShader() {
                this._cubemapMaterial === null && (this._cubemapMaterial = x2(), this._compileMaterial(this._cubemapMaterial))
            }
            compileEquirectangularShader() {
                this._equirectMaterial === null && (this._equirectMaterial = E2(), this._compileMaterial(this._equirectMaterial))
            }
            dispose() {
                this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose()
            }
            _setSize(t) {
                this._lodMax = Math.floor(Math.log2(t)), this._cubeSize = Math.pow(2, this._lodMax)
            }
            _dispose() {
                this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
                for (let t = 0; t < this._lodPlanes.length; t++) this._lodPlanes[t].dispose()
            }
            _cleanup(t) {
                this._renderer.setRenderTarget(gl, bl, wl), this._renderer.xr.enabled = El, t.scissorTest = !1, Cf(t, 0, 0, t.width, t.height)
            }
            _fromTexture(t, e) {
                t.mapping === Uo || t.mapping === Oo ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), gl = this._renderer.getRenderTarget(), bl = this._renderer.getActiveCubeFace(), wl = this._renderer.getActiveMipmapLevel(), El = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
                let n = e || this._allocateTargets();
                return this._textureToCubeUV(t, n), this._applyPMREM(n), this._cleanup(n), n
            }
            _allocateTargets() {
                let t = 3 * Math.max(this._cubeSize, 112),
                    e = 4 * this._cubeSize,
                    n = {
                        magFilter: We,
                        minFilter: We,
                        generateMipmaps: !1,
                        type: hn,
                        format: Tn,
                        colorSpace: Ge,
                        depthBuffer: !1
                    },
                    o = w2(t, e, n);
                if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
                    this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = w2(t, e, n);
                    let {
                        _lodMax: r
                    } = this;
                    ({
                        sizeLods: this._sizeLods,
                        lodPlanes: this._lodPlanes,
                        sigmas: this._sigmas
                    } = ry(r)), this._blurMaterial = sy(r, t, e)
                }
                return o
            }
            _compileMaterial(t) {
                let e = new $t(this._lodPlanes[0], t);
                this._renderer.compile(e, yl)
            }
            _sceneToCubeUV(t, e, n, o, r) {
                let p = new Ve(90, 1, e, n),
                    f = [1, -1, 1, 1, 1, 1],
                    u = [1, 1, 1, -1, -1, -1],
                    l = this._renderer,
                    c = l.autoClear,
                    h = l.toneMapping;
                l.getClearColor(g2), l.toneMapping = Di, l.autoClear = !1, l.state.buffers.depth.getReversed() && (l.setRenderTarget(o), l.clearDepth(), l.setRenderTarget(null));
                let g = new Ae({
                        name: "PMREM.Background",
                        side: on,
                        depthWrite: !1,
                        depthTest: !1
                    }),
                    d = new $t(new Ai, g),
                    m = !1,
                    x = t.background;
                x ? x.isColor && (g.color.copy(x), t.background = null, m = !0) : (g.color.copy(g2), m = !0);
                for (let E = 0; E < 6; E++) {
                    let b = E % 3;
                    b === 0 ? (p.up.set(0, f[E], 0), p.position.set(r.x, r.y, r.z), p.lookAt(r.x + u[E], r.y, r.z)) : b === 1 ? (p.up.set(0, 0, f[E]), p.position.set(r.x, r.y, r.z), p.lookAt(r.x, r.y + u[E], r.z)) : (p.up.set(0, f[E], 0), p.position.set(r.x, r.y, r.z), p.lookAt(r.x, r.y, r.z + u[E]));
                    let S = this._cubeSize;
                    Cf(o, b * S, E > 2 ? S : 0, S, S), l.setRenderTarget(o), m && l.render(d, p), l.render(t, p)
                }
                d.geometry.dispose(), d.material.dispose(), l.toneMapping = h, l.autoClear = c, t.background = x
            }
            _textureToCubeUV(t, e) {
                let n = this._renderer,
                    o = t.mapping === Uo || t.mapping === Oo;
                o ? (this._cubemapMaterial === null && (this._cubemapMaterial = x2()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = E2());
                let r = o ? this._cubemapMaterial : this._equirectMaterial,
                    s = new $t(this._lodPlanes[0], r),
                    a = r.uniforms;
                a.envMap.value = t;
                let p = this._cubeSize;
                Cf(e, 0, 0, 3 * p, 2 * p), n.setRenderTarget(e), n.render(s, yl)
            }
            _applyPMREM(t) {
                let e = this._renderer,
                    n = e.autoClear;
                e.autoClear = !1;
                let o = this._lodPlanes.length;
                for (let r = 1; r < o; r++) {
                    let s = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]),
                        a = b2[(o - r - 1) % b2.length];
                    this._blur(t, r - 1, r, s, a)
                }
                e.autoClear = n
            }
            _blur(t, e, n, o, r) {
                let s = this._pingPongRenderTarget;
                this._halfBlur(t, s, e, n, o, "latitudinal", r), this._halfBlur(s, t, n, n, o, "longitudinal", r)
            }
            _halfBlur(t, e, n, o, r, s, a) {
                let p = this._renderer,
                    f = this._blurMaterial;
                s !== "latitudinal" && s !== "longitudinal" && console.error("blur direction must be either latitudinal or longitudinal!");
                let u = 3,
                    l = new $t(this._lodPlanes[o], f),
                    c = f.uniforms,
                    h = this._sizeLods[n] - 1,
                    y = isFinite(r) ? Math.PI / (2 * h) : 2 * Math.PI / (2 * zo - 1),
                    g = r / y,
                    d = isFinite(r) ? 1 + Math.floor(u * g) : zo;
                d > zo && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${zo}`);
                let m = [],
                    x = 0;
                for (let L = 0; L < zo; ++L) {
                    let I = L / g,
                        C = Math.exp(-I * I / 2);
                    m.push(C), L === 0 ? x += C : L < d && (x += 2 * C)
                }
                for (let L = 0; L < m.length; L++) m[L] = m[L] / x;
                c.envMap.value = t.texture, c.samples.value = d, c.weights.value = m, c.latitudinal.value = s === "latitudinal", a && (c.poleAxis.value = a);
                let {
                    _lodMax: E
                } = this;
                c.dTheta.value = y, c.mipInt.value = E - n;
                let b = this._sizeLods[o],
                    S = 3 * b * (o > E - Fr ? o - E + Fr : 0),
                    v = 4 * (this._cubeSize - b);
                Cf(e, S, v, 3 * b, 2 * b), p.setRenderTarget(e), p.render(l, yl)
            }
        };

    function ry(i) {
        let t = [],
            e = [],
            n = [],
            o = i,
            r = i - Fr + 1 + y2.length;
        for (let s = 0; s < r; s++) {
            let a = Math.pow(2, o);
            e.push(a);
            let p = 1 / a;
            s > i - Fr ? p = y2[s - i + Fr - 1] : s === 0 && (p = 0), n.push(p);
            let f = 1 / (a - 2),
                u = -f,
                l = 1 + f,
                c = [u, u, l, u, l, l, u, u, l, l, u, l],
                h = 6,
                y = 6,
                g = 3,
                d = 2,
                m = 1,
                x = new Float32Array(g * y * h),
                E = new Float32Array(d * y * h),
                b = new Float32Array(m * y * h);
            for (let v = 0; v < h; v++) {
                let L = v % 3 * 2 / 3 - 1,
                    I = v > 2 ? 0 : -1,
                    C = [L, I, 0, L + 2 / 3, I, 0, L + 2 / 3, I + 1, 0, L, I, 0, L + 2 / 3, I + 1, 0, L, I + 1, 0];
                x.set(C, g * y * v), E.set(c, d * y * v);
                let _ = [v, v, v, v, v, v];
                b.set(_, m * y * v)
            }
            let S = new xe;
            S.setAttribute("position", new le(x, g)), S.setAttribute("uv", new le(E, d)), S.setAttribute("faceIndex", new le(b, m)), t.push(S), o > Fr && o--
        }
        return {
            lodPlanes: t,
            sizeLods: e,
            sigmas: n
        }
    }

    function w2(i, t, e) {
        let n = new Fe(i, t, e);
        return n.texture.mapping = Js, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n
    }

    function Cf(i, t, e, n, o) {
        i.viewport.set(t, e, n, o), i.scissor.set(t, e, n, o)
    }

    function sy(i, t, e) {
        let n = new Float32Array(zo),
            o = new D(0, 1, 0);
        return new we({
            name: "SphericalGaussianBlur",
            defines: {
                n: zo,
                CUBEUV_TEXEL_WIDTH: 1 / t,
                CUBEUV_TEXEL_HEIGHT: 1 / e,
                CUBEUV_MAX_MIP: `${i}.0`
            },
            uniforms: {
                envMap: {
                    value: null
                },
                samples: {
                    value: 1
                },
                weights: {
                    value: n
                },
                latitudinal: {
                    value: !1
                },
                dTheta: {
                    value: 0
                },
                mipInt: {
                    value: 0
                },
                poleAxis: {
                    value: o
                }
            },
            vertexShader: Ml(),
            fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,
            blending: zn,
            depthTest: !1,
            depthWrite: !1
        })
    }

    function E2() {
        return new we({
            name: "EquirectangularToCubeUV",
            uniforms: {
                envMap: {
                    value: null
                }
            },
            vertexShader: Ml(),
            fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,
            blending: zn,
            depthTest: !1,
            depthWrite: !1
        })
    }

    function x2() {
        return new we({
            name: "CubemapToCubeUV",
            uniforms: {
                envMap: {
                    value: null
                },
                flipEnvMap: {
                    value: -1
                }
            },
            vertexShader: Ml(),
            fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,
            blending: zn,
            depthTest: !1,
            depthWrite: !1
        })
    }

    function Ml() {
        return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`
    }

    function ay(i) {
        let t = new WeakMap,
            e = null;

        function n(a) {
            if (a && a.isTexture) {
                let p = a.mapping,
                    f = p === Up || p === Op,
                    u = p === Uo || p === Oo;
                if (f || u) {
                    let l = t.get(a),
                        c = l !== void 0 ? l.texture.pmremVersion : 0;
                    if (a.isRenderTargetTexture && a.pmremVersion !== c) return e === null && (e = new vf(i)), l = f ? e.fromEquirectangular(a, l) : e.fromCubemap(a, l), l.texture.pmremVersion = a.pmremVersion, t.set(a, l), l.texture;
                    if (l !== void 0) return l.texture;
                    {
                        let h = a.image;
                        return f && h && h.height > 0 || u && h && o(h) ? (e === null && (e = new vf(i)), l = f ? e.fromEquirectangular(a) : e.fromCubemap(a), l.texture.pmremVersion = a.pmremVersion, t.set(a, l), a.addEventListener("dispose", r), l.texture) : null
                    }
                }
            }
            return a
        }

        function o(a) {
            let p = 0,
                f = 6;
            for (let u = 0; u < f; u++) a[u] !== void 0 && p++;
            return p === f
        }

        function r(a) {
            let p = a.target;
            p.removeEventListener("dispose", r);
            let f = t.get(p);
            f !== void 0 && (t.delete(p), f.dispose())
        }

        function s() {
            t = new WeakMap, e !== null && (e.dispose(), e = null)
        }
        return {
            get: n,
            dispose: s
        }
    }

    function py(i) {
        let t = {};

        function e(n) {
            if (t[n] !== void 0) return t[n];
            let o;
            switch (n) {
                case "WEBGL_depth_texture":
                    o = i.getExtension("WEBGL_depth_texture") || i.getExtension("MOZ_WEBGL_depth_texture") || i.getExtension("WEBKIT_WEBGL_depth_texture");
                    break;
                case "EXT_texture_filter_anisotropic":
                    o = i.getExtension("EXT_texture_filter_anisotropic") || i.getExtension("MOZ_EXT_texture_filter_anisotropic") || i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
                    break;
                case "WEBGL_compressed_texture_s3tc":
                    o = i.getExtension("WEBGL_compressed_texture_s3tc") || i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
                    break;
                case "WEBGL_compressed_texture_pvrtc":
                    o = i.getExtension("WEBGL_compressed_texture_pvrtc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
                    break;
                default:
                    o = i.getExtension(n)
            }
            return t[n] = o, o
        }
        return {
            has: function(n) {
                return e(n) !== null
            },
            init: function() {
                e("EXT_color_buffer_float"), e("WEBGL_clip_cull_distance"), e("OES_texture_float_linear"), e("EXT_color_buffer_half_float"), e("WEBGL_multisampled_render_to_texture"), e("WEBGL_render_shared_exponent")
            },
            get: function(n) {
                let o = e(n);
                return o === null && Er("THREE.WebGLRenderer: " + n + " extension not supported."), o
            }
        }
    }

    function fy(i, t, e, n) {
        let o = {},
            r = new WeakMap;

        function s(l) {
            let c = l.target;
            c.index !== null && t.remove(c.index);
            for (let y in c.attributes) t.remove(c.attributes[y]);
            c.removeEventListener("dispose", s), delete o[c.id];
            let h = r.get(c);
            h && (t.remove(h), r.delete(c)), n.releaseStatesOfGeometry(c), c.isInstancedBufferGeometry === !0 && delete c._maxInstanceCount, e.memory.geometries--
        }

        function a(l, c) {
            return o[c.id] === !0 || (c.addEventListener("dispose", s), o[c.id] = !0, e.memory.geometries++), c
        }

        function p(l) {
            let c = l.attributes;
            for (let h in c) t.update(c[h], i.ARRAY_BUFFER)
        }

        function f(l) {
            let c = [],
                h = l.index,
                y = l.attributes.position,
                g = 0;
            if (h !== null) {
                let x = h.array;
                g = h.version;
                for (let E = 0, b = x.length; E < b; E += 3) {
                    let S = x[E + 0],
                        v = x[E + 1],
                        L = x[E + 2];
                    c.push(S, v, v, L, L, S)
                }
            } else if (y !== void 0) {
                let x = y.array;
                g = y.version;
                for (let E = 0, b = x.length / 3 - 1; E < b; E += 3) {
                    let S = E + 0,
                        v = E + 1,
                        L = E + 2;
                    c.push(S, v, v, L, L, S)
                }
            } else return;
            let d = new(ul(c) ? Ts : xs)(c, 1);
            d.version = g;
            let m = r.get(l);
            m && t.remove(m), r.set(l, d)
        }

        function u(l) {
            let c = r.get(l);
            if (c) {
                let h = l.index;
                h !== null && c.version < h.version && f(l)
            } else f(l);
            return r.get(l)
        }
        return {
            get: a,
            update: p,
            getWireframeAttribute: u
        }
    }

    function uy(i, t, e) {
        let n;

        function o(c) {
            n = c
        }
        let r, s;

        function a(c) {
            r = c.type, s = c.bytesPerElement
        }

        function p(c, h) {
            i.drawElements(n, h, r, c * s), e.update(h, n, 1)
        }

        function f(c, h, y) {
            y !== 0 && (i.drawElementsInstanced(n, h, r, c * s, y), e.update(h, n, y))
        }

        function u(c, h, y) {
            if (y === 0) return;
            t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, h, 0, r, c, 0, y);
            let d = 0;
            for (let m = 0; m < y; m++) d += h[m];
            e.update(d, n, 1)
        }

        function l(c, h, y, g) {
            if (y === 0) return;
            let d = t.get("WEBGL_multi_draw");
            if (d === null)
                for (let m = 0; m < c.length; m++) f(c[m] / s, h[m], g[m]);
            else {
                d.multiDrawElementsInstancedWEBGL(n, h, 0, r, c, 0, g, 0, y);
                let m = 0;
                for (let x = 0; x < y; x++) m += h[x] * g[x];
                e.update(m, n, 1)
            }
        }
        this.setMode = o, this.setIndex = a, this.render = p, this.renderInstances = f, this.renderMultiDraw = u, this.renderMultiDrawInstances = l
    }

    function ly(i) {
        let t = {
                geometries: 0,
                textures: 0
            },
            e = {
                frame: 0,
                calls: 0,
                triangles: 0,
                points: 0,
                lines: 0
            };

        function n(r, s, a) {
            switch (e.calls++, s) {
                case i.TRIANGLES:
                    e.triangles += a * (r / 3);
                    break;
                case i.LINES:
                    e.lines += a * (r / 2);
                    break;
                case i.LINE_STRIP:
                    e.lines += a * (r - 1);
                    break;
                case i.LINE_LOOP:
                    e.lines += a * r;
                    break;
                case i.POINTS:
                    e.points += a * r;
                    break;
                default:
                    console.error("THREE.WebGLInfo: Unknown draw mode:", s);
                    break
            }
        }

        function o() {
            e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0
        }
        return {
            memory: t,
            render: e,
            programs: null,
            autoReset: !0,
            reset: o,
            update: n
        }
    }

    function cy(i, t, e) {
        let n = new WeakMap,
            o = new se;

        function r(s, a, p) {
            let f = s.morphTargetInfluences,
                u = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color,
                l = u !== void 0 ? u.length : 0,
                c = n.get(a);
            if (c === void 0 || c.count !== l) {
                let C = function() {
                    L.dispose(), n.delete(a), a.removeEventListener("dispose", C)
                };
                c !== void 0 && c.texture.dispose();
                let h = a.morphAttributes.position !== void 0,
                    y = a.morphAttributes.normal !== void 0,
                    g = a.morphAttributes.color !== void 0,
                    d = a.morphAttributes.position || [],
                    m = a.morphAttributes.normal || [],
                    x = a.morphAttributes.color || [],
                    E = 0;
                h === !0 && (E = 1), y === !0 && (E = 2), g === !0 && (E = 3);
                let b = a.attributes.position.count * E,
                    S = 1;
                b > t.maxTextureSize && (S = Math.ceil(b / t.maxTextureSize), b = t.maxTextureSize);
                let v = new Float32Array(b * S * 4 * l),
                    L = new ws(v, b, S, l);
                L.type = Dn, L.needsUpdate = !0;
                let I = E * 4;
                for (let _ = 0; _ < l; _++) {
                    let V = d[_],
                        O = m[_],
                        H = x[_],
                        W = b * S * 4 * _;
                    for (let Q = 0; Q < V.count; Q++) {
                        let Z = Q * I;
                        h === !0 && (o.fromBufferAttribute(V, Q), v[W + Z + 0] = o.x, v[W + Z + 1] = o.y, v[W + Z + 2] = o.z, v[W + Z + 3] = 0), y === !0 && (o.fromBufferAttribute(O, Q), v[W + Z + 4] = o.x, v[W + Z + 5] = o.y, v[W + Z + 6] = o.z, v[W + Z + 7] = 0), g === !0 && (o.fromBufferAttribute(H, Q), v[W + Z + 8] = o.x, v[W + Z + 9] = o.y, v[W + Z + 10] = o.z, v[W + Z + 11] = H.itemSize === 4 ? o.w : 1)
                    }
                }
                c = {
                    count: l,
                    texture: L,
                    size: new at(b, S)
                }, n.set(a, c), a.addEventListener("dispose", C)
            }
            if (s.isInstancedMesh === !0 && s.morphTexture !== null) p.getUniforms().setValue(i, "morphTexture", s.morphTexture, e);
            else {
                let h = 0;
                for (let g = 0; g < f.length; g++) h += f[g];
                let y = a.morphTargetsRelative ? 1 : 1 - h;
                p.getUniforms().setValue(i, "morphTargetBaseInfluence", y), p.getUniforms().setValue(i, "morphTargetInfluences", f)
            }
            p.getUniforms().setValue(i, "morphTargetsTexture", c.texture, e), p.getUniforms().setValue(i, "morphTargetsTextureSize", c.size)
        }
        return {
            update: r
        }
    }

    function hy(i, t, e, n) {
        let o = new WeakMap;

        function r(p) {
            let f = n.render.frame,
                u = p.geometry,
                l = t.get(p, u);
            if (o.get(l) !== f && (t.update(l), o.set(l, f)), p.isInstancedMesh && (p.hasEventListener("dispose", a) === !1 && p.addEventListener("dispose", a), o.get(p) !== f && (e.update(p.instanceMatrix, i.ARRAY_BUFFER), p.instanceColor !== null && e.update(p.instanceColor, i.ARRAY_BUFFER), o.set(p, f))), p.isSkinnedMesh) {
                let c = p.skeleton;
                o.get(c) !== f && (c.update(), o.set(c, f))
            }
            return l
        }

        function s() {
            o = new WeakMap
        }

        function a(p) {
            let f = p.target;
            f.removeEventListener("dispose", a), e.remove(f.instanceMatrix), f.instanceColor !== null && e.remove(f.instanceColor)
        }
        return {
            update: r,
            dispose: s
        }
    }
    var H2 = new He,
        T2 = new Ss(1, 1),
        F2 = new ws,
        z2 = new tp,
        $2 = new As,
        _2 = [],
        A2 = [],
        C2 = new Float32Array(16),
        R2 = new Float32Array(9),
        v2 = new Float32Array(4);

    function $r(i, t, e) {
        let n = i[0];
        if (n <= 0 || n > 0) return i;
        let o = t * e,
            r = _2[o];
        if (r === void 0 && (r = new Float32Array(o), _2[o] = r), t !== 0) {
            n.toArray(r, 0);
            for (let s = 1, a = 0; s !== t; ++s) a += e, i[s].toArray(r, a)
        }
        return r
    }

    function Oe(i, t) {
        if (i.length !== t.length) return !1;
        for (let e = 0, n = i.length; e < n; e++)
            if (i[e] !== t[e]) return !1;
        return !0
    }

    function Pe(i, t) {
        for (let e = 0, n = t.length; e < n; e++) i[e] = t[e]
    }

    function Sf(i, t) {
        let e = A2[t];
        e === void 0 && (e = new Int32Array(t), A2[t] = e);
        for (let n = 0; n !== t; ++n) e[n] = i.allocateTextureUnit();
        return e
    }

    function my(i, t) {
        let e = this.cache;
        e[0] !== t && (i.uniform1f(this.addr, t), e[0] = t)
    }

    function dy(i, t) {
        let e = this.cache;
        if (t.x !== void 0)(e[0] !== t.x || e[1] !== t.y) && (i.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
        else {
            if (Oe(e, t)) return;
            i.uniform2fv(this.addr, t), Pe(e, t)
        }
    }

    function yy(i, t) {
        let e = this.cache;
        if (t.x !== void 0)(e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
        else if (t.r !== void 0)(e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (i.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
        else {
            if (Oe(e, t)) return;
            i.uniform3fv(this.addr, t), Pe(e, t)
        }
    }

    function gy(i, t) {
        let e = this.cache;
        if (t.x !== void 0)(e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
        else {
            if (Oe(e, t)) return;
            i.uniform4fv(this.addr, t), Pe(e, t)
        }
    }

    function by(i, t) {
        let e = this.cache,
            n = t.elements;
        if (n === void 0) {
            if (Oe(e, t)) return;
            i.uniformMatrix2fv(this.addr, !1, t), Pe(e, t)
        } else {
            if (Oe(e, n)) return;
            v2.set(n), i.uniformMatrix2fv(this.addr, !1, v2), Pe(e, n)
        }
    }

    function wy(i, t) {
        let e = this.cache,
            n = t.elements;
        if (n === void 0) {
            if (Oe(e, t)) return;
            i.uniformMatrix3fv(this.addr, !1, t), Pe(e, t)
        } else {
            if (Oe(e, n)) return;
            R2.set(n), i.uniformMatrix3fv(this.addr, !1, R2), Pe(e, n)
        }
    }

    function Ey(i, t) {
        let e = this.cache,
            n = t.elements;
        if (n === void 0) {
            if (Oe(e, t)) return;
            i.uniformMatrix4fv(this.addr, !1, t), Pe(e, t)
        } else {
            if (Oe(e, n)) return;
            C2.set(n), i.uniformMatrix4fv(this.addr, !1, C2), Pe(e, n)
        }
    }

    function xy(i, t) {
        let e = this.cache;
        e[0] !== t && (i.uniform1i(this.addr, t), e[0] = t)
    }

    function Ty(i, t) {
        let e = this.cache;
        if (t.x !== void 0)(e[0] !== t.x || e[1] !== t.y) && (i.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
        else {
            if (Oe(e, t)) return;
            i.uniform2iv(this.addr, t), Pe(e, t)
        }
    }

    function _y(i, t) {
        let e = this.cache;
        if (t.x !== void 0)(e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
        else {
            if (Oe(e, t)) return;
            i.uniform3iv(this.addr, t), Pe(e, t)
        }
    }

    function Ay(i, t) {
        let e = this.cache;
        if (t.x !== void 0)(e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
        else {
            if (Oe(e, t)) return;
            i.uniform4iv(this.addr, t), Pe(e, t)
        }
    }

    function Cy(i, t) {
        let e = this.cache;
        e[0] !== t && (i.uniform1ui(this.addr, t), e[0] = t)
    }

    function Ry(i, t) {
        let e = this.cache;
        if (t.x !== void 0)(e[0] !== t.x || e[1] !== t.y) && (i.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
        else {
            if (Oe(e, t)) return;
            i.uniform2uiv(this.addr, t), Pe(e, t)
        }
    }

    function vy(i, t) {
        let e = this.cache;
        if (t.x !== void 0)(e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
        else {
            if (Oe(e, t)) return;
            i.uniform3uiv(this.addr, t), Pe(e, t)
        }
    }

    function Ly(i, t) {
        let e = this.cache;
        if (t.x !== void 0)(e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
        else {
            if (Oe(e, t)) return;
            i.uniform4uiv(this.addr, t), Pe(e, t)
        }
    }

    function Sy(i, t, e) {
        let n = this.cache,
            o = e.allocateTextureUnit();
        n[0] !== o && (i.uniform1i(this.addr, o), n[0] = o);
        let r;
        this.type === i.SAMPLER_2D_SHADOW ? (T2.compareFunction = sl, r = T2) : r = H2, e.setTexture2D(t || r, o)
    }

    function My(i, t, e) {
        let n = this.cache,
            o = e.allocateTextureUnit();
        n[0] !== o && (i.uniform1i(this.addr, o), n[0] = o), e.setTexture3D(t || z2, o)
    }

    function Dy(i, t, e) {
        let n = this.cache,
            o = e.allocateTextureUnit();
        n[0] !== o && (i.uniform1i(this.addr, o), n[0] = o), e.setTextureCube(t || $2, o)
    }

    function Iy(i, t, e) {
        let n = this.cache,
            o = e.allocateTextureUnit();
        n[0] !== o && (i.uniform1i(this.addr, o), n[0] = o), e.setTexture2DArray(t || F2, o)
    }

    function Vy(i) {
        switch (i) {
            case 5126:
                return my;
            case 35664:
                return dy;
            case 35665:
                return yy;
            case 35666:
                return gy;
            case 35674:
                return by;
            case 35675:
                return wy;
            case 35676:
                return Ey;
            case 5124:
            case 35670:
                return xy;
            case 35667:
            case 35671:
                return Ty;
            case 35668:
            case 35672:
                return _y;
            case 35669:
            case 35673:
                return Ay;
            case 5125:
                return Cy;
            case 36294:
                return Ry;
            case 36295:
                return vy;
            case 36296:
                return Ly;
            case 35678:
            case 36198:
            case 36298:
            case 36306:
            case 35682:
                return Sy;
            case 35679:
            case 36299:
            case 36307:
                return My;
            case 35680:
            case 36300:
            case 36308:
            case 36293:
                return Dy;
            case 36289:
            case 36303:
            case 36311:
            case 36292:
                return Iy
        }
    }

    function Ny(i, t) {
        i.uniform1fv(this.addr, t)
    }

    function Uy(i, t) {
        let e = $r(t, this.size, 2);
        i.uniform2fv(this.addr, e)
    }

    function Oy(i, t) {
        let e = $r(t, this.size, 3);
        i.uniform3fv(this.addr, e)
    }

    function Py(i, t) {
        let e = $r(t, this.size, 4);
        i.uniform4fv(this.addr, e)
    }

    function By(i, t) {
        let e = $r(t, this.size, 4);
        i.uniformMatrix2fv(this.addr, !1, e)
    }

    function ky(i, t) {
        let e = $r(t, this.size, 9);
        i.uniformMatrix3fv(this.addr, !1, e)
    }

    function Hy(i, t) {
        let e = $r(t, this.size, 16);
        i.uniformMatrix4fv(this.addr, !1, e)
    }

    function Fy(i, t) {
        i.uniform1iv(this.addr, t)
    }

    function zy(i, t) {
        i.uniform2iv(this.addr, t)
    }

    function $y(i, t) {
        i.uniform3iv(this.addr, t)
    }

    function Wy(i, t) {
        i.uniform4iv(this.addr, t)
    }

    function Gy(i, t) {
        i.uniform1uiv(this.addr, t)
    }

    function Zy(i, t) {
        i.uniform2uiv(this.addr, t)
    }

    function qy(i, t) {
        i.uniform3uiv(this.addr, t)
    }

    function Qy(i, t) {
        i.uniform4uiv(this.addr, t)
    }

    function Xy(i, t, e) {
        let n = this.cache,
            o = t.length,
            r = Sf(e, o);
        Oe(n, r) || (i.uniform1iv(this.addr, r), Pe(n, r));
        for (let s = 0; s !== o; ++s) e.setTexture2D(t[s] || H2, r[s])
    }

    function Yy(i, t, e) {
        let n = this.cache,
            o = t.length,
            r = Sf(e, o);
        Oe(n, r) || (i.uniform1iv(this.addr, r), Pe(n, r));
        for (let s = 0; s !== o; ++s) e.setTexture3D(t[s] || z2, r[s])
    }

    function jy(i, t, e) {
        let n = this.cache,
            o = t.length,
            r = Sf(e, o);
        Oe(n, r) || (i.uniform1iv(this.addr, r), Pe(n, r));
        for (let s = 0; s !== o; ++s) e.setTextureCube(t[s] || $2, r[s])
    }

    function Jy(i, t, e) {
        let n = this.cache,
            o = t.length,
            r = Sf(e, o);
        Oe(n, r) || (i.uniform1iv(this.addr, r), Pe(n, r));
        for (let s = 0; s !== o; ++s) e.setTexture2DArray(t[s] || F2, r[s])
    }

    function Ky(i) {
        switch (i) {
            case 5126:
                return Ny;
            case 35664:
                return Uy;
            case 35665:
                return Oy;
            case 35666:
                return Py;
            case 35674:
                return By;
            case 35675:
                return ky;
            case 35676:
                return Hy;
            case 5124:
            case 35670:
                return Fy;
            case 35667:
            case 35671:
                return zy;
            case 35668:
            case 35672:
                return $y;
            case 35669:
            case 35673:
                return Wy;
            case 5125:
                return Gy;
            case 36294:
                return Zy;
            case 36295:
                return qy;
            case 36296:
                return Qy;
            case 35678:
            case 36198:
            case 36298:
            case 36306:
            case 35682:
                return Xy;
            case 35679:
            case 36299:
            case 36307:
                return Yy;
            case 35680:
            case 36300:
            case 36308:
            case 36293:
                return jy;
            case 36289:
            case 36303:
            case 36311:
            case 36292:
                return Jy
        }
    }
    var Tl = class {
            constructor(t, e, n) {
                this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = Vy(e.type)
            }
        },
        _l = class {
            constructor(t, e, n) {
                this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = Ky(e.type)
            }
        },
        Al = class {
            constructor(t) {
                this.id = t, this.seq = [], this.map = {}
            }
            setValue(t, e, n) {
                let o = this.seq;
                for (let r = 0, s = o.length; r !== s; ++r) {
                    let a = o[r];
                    a.setValue(t, e[a.id], n)
                }
            }
        },
        xl = /(\w+)(\])?(\[|\.)?/g;

    function L2(i, t) {
        i.seq.push(t), i.map[t.id] = t
    }

    function t4(i, t, e) {
        let n = i.name,
            o = n.length;
        for (xl.lastIndex = 0;;) {
            let r = xl.exec(n),
                s = xl.lastIndex,
                a = r[1],
                p = r[2] === "]",
                f = r[3];
            if (p && (a = a | 0), f === void 0 || f === "[" && s + 2 === o) {
                L2(e, f === void 0 ? new Tl(a, i, t) : new _l(a, i, t));
                break
            } else {
                let l = e.map[a];
                l === void 0 && (l = new Al(a), L2(e, l)), e = l
            }
        }
    }
    var zr = class {
        constructor(t, e) {
            this.seq = [], this.map = {};
            let n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
            for (let o = 0; o < n; ++o) {
                let r = t.getActiveUniform(e, o),
                    s = t.getUniformLocation(e, r.name);
                t4(r, s, this)
            }
        }
        setValue(t, e, n, o) {
            let r = this.map[e];
            r !== void 0 && r.setValue(t, n, o)
        }
        setOptional(t, e, n) {
            let o = e[n];
            o !== void 0 && this.setValue(t, n, o)
        }
        static upload(t, e, n, o) {
            for (let r = 0, s = e.length; r !== s; ++r) {
                let a = e[r],
                    p = n[a.id];
                p.needsUpdate !== !1 && a.setValue(t, p.value, o)
            }
        }
        static seqWithValue(t, e) {
            let n = [];
            for (let o = 0, r = t.length; o !== r; ++o) {
                let s = t[o];
                s.id in e && n.push(s)
            }
            return n
        }
    };

    function S2(i, t, e) {
        let n = i.createShader(t);
        return i.shaderSource(n, e), i.compileShader(n), n
    }
    var e4 = 37297,
        n4 = 0;

    function i4(i, t) {
        let e = i.split(`
`),
            n = [],
            o = Math.max(t - 6, 0),
            r = Math.min(t + 6, e.length);
        for (let s = o; s < r; s++) {
            let a = s + 1;
            n.push(`${a===t?">":" "} ${a}: ${e[s]}`)
        }
        return n.join(`
`)
    }
    var M2 = new Zt;

    function o4(i) {
        jt._getMatrix(M2, jt.workingColorSpace, i);
        let t = `mat3( ${M2.elements.map(e=>e.toFixed(4))} )`;
        switch (jt.getTransfer(i)) {
            case gs:
                return [t, "LinearTransferOETF"];
            case fe:
                return [t, "sRGBTransferOETF"];
            default:
                return console.warn("THREE.WebGLProgram: Unsupported color space: ", i), [t, "LinearTransferOETF"]
        }
    }

    function D2(i, t, e) {
        let n = i.getShaderParameter(t, i.COMPILE_STATUS),
            r = (i.getShaderInfoLog(t) || "").trim();
        if (n && r === "") return "";
        let s = /ERROR: 0:(\d+)/.exec(r);
        if (s) {
            let a = parseInt(s[1]);
            return e.toUpperCase() + `

` + r + `

` + i4(i.getShaderSource(t), a)
        } else return r
    }

    function r4(i, t) {
        let e = o4(t);
        return [`vec4 ${i}( vec4 value ) {`, `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`, "}"].join(`
`)
    }

    function s4(i, t) {
        let e;
        switch (t) {
            case Sp:
                e = "Linear";
                break;
            case Mp:
                e = "Reinhard";
                break;
            case Dp:
                e = "Cineon";
                break;
            case Nr:
                e = "ACESFilmic";
                break;
            case Vp:
                e = "AgX";
                break;
            case Np:
                e = "Neutral";
                break;
            case Ip:
                e = "Custom";
                break;
            default:
                console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), e = "Linear"
        }
        return "vec3 " + i + "( vec3 color ) { return " + e + "ToneMapping( color ); }"
    }
    var Rf = new D;

    function a4() {
        jt.getLuminanceCoefficients(Rf);
        let i = Rf.x.toFixed(4),
            t = Rf.y.toFixed(4),
            e = Rf.z.toFixed(4);
        return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${i}, ${t}, ${e} );`, "	return dot( weights, rgb );", "}"].join(`
`)
    }

    function p4(i) {
        return [i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(oa).join(`
`)
    }

    function f4(i) {
        let t = [];
        for (let e in i) {
            let n = i[e];
            n !== !1 && t.push("#define " + e + " " + n)
        }
        return t.join(`
`)
    }

    function u4(i, t) {
        let e = {},
            n = i.getProgramParameter(t, i.ACTIVE_ATTRIBUTES);
        for (let o = 0; o < n; o++) {
            let r = i.getActiveAttrib(t, o),
                s = r.name,
                a = 1;
            r.type === i.FLOAT_MAT2 && (a = 2), r.type === i.FLOAT_MAT3 && (a = 3), r.type === i.FLOAT_MAT4 && (a = 4), e[s] = {
                type: r.type,
                location: i.getAttribLocation(t, s),
                locationSize: a
            }
        }
        return e
    }

    function oa(i) {
        return i !== ""
    }

    function I2(i, t) {
        let e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
        return i.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows)
    }

    function V2(i, t) {
        return i.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection)
    }
    var l4 = /^[ \t]*#include +<([\w\d./]+)>/gm;

    function Cl(i) {
        return i.replace(l4, h4)
    }
    var c4 = new Map;

    function h4(i, t) {
        let e = Xt[t];
        if (e === void 0) {
            let n = c4.get(t);
            if (n !== void 0) e = Xt[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
            else throw new Error("Can not resolve #include <" + t + ">")
        }
        return Cl(e)
    }
    var m4 = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;

    function N2(i) {
        return i.replace(m4, d4)
    }

    function d4(i, t, e, n) {
        let o = "";
        for (let r = parseInt(t); r < parseInt(e); r++) o += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
        return o
    }

    function U2(i) {
        let t = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
        return i.precision === "highp" ? t += `
#define HIGH_PRECISION` : i.precision === "mediump" ? t += `
#define MEDIUM_PRECISION` : i.precision === "lowp" && (t += `
#define LOW_PRECISION`), t
    }

    function y4(i) {
        let t = "SHADOWMAP_TYPE_BASIC";
        return i.shadowMapType === Zu ? t = "SHADOWMAP_TYPE_PCF" : i.shadowMapType === xp ? t = "SHADOWMAP_TYPE_PCF_SOFT" : i.shadowMapType === ai && (t = "SHADOWMAP_TYPE_VSM"), t
    }

    function g4(i) {
        let t = "ENVMAP_TYPE_CUBE";
        if (i.envMap) switch (i.envMapMode) {
            case Uo:
            case Oo:
                t = "ENVMAP_TYPE_CUBE";
                break;
            case Js:
                t = "ENVMAP_TYPE_CUBE_UV";
                break
        }
        return t
    }

    function b4(i) {
        let t = "ENVMAP_MODE_REFLECTION";
        return i.envMap && i.envMapMode === Oo && (t = "ENVMAP_MODE_REFRACTION"), t
    }

    function w4(i) {
        let t = "ENVMAP_BLENDING_NONE";
        if (i.envMap) switch (i.combine) {
            case Xu:
                t = "ENVMAP_BLENDING_MULTIPLY";
                break;
            case Zh:
                t = "ENVMAP_BLENDING_MIX";
                break;
            case qh:
                t = "ENVMAP_BLENDING_ADD";
                break
        }
        return t
    }

    function E4(i) {
        let t = i.envMapCubeUVHeight;
        if (t === null) return null;
        let e = Math.log2(t) - 2,
            n = 1 / t;
        return {
            texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)),
            texelHeight: n,
            maxMip: e
        }
    }

    function x4(i, t, e, n) {
        let o = i.getContext(),
            r = e.defines,
            s = e.vertexShader,
            a = e.fragmentShader,
            p = y4(e),
            f = g4(e),
            u = b4(e),
            l = w4(e),
            c = E4(e),
            h = p4(e),
            y = f4(r),
            g = o.createProgram(),
            d, m, x = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
        e.isRawShaderMaterial ? (d = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, y].filter(oa).join(`
`), d.length > 0 && (d += `
`), m = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, y].filter(oa).join(`
`), m.length > 0 && (m += `
`)) : (d = [U2(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, y, e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", e.batching ? "#define USE_BATCHING" : "", e.batchingColor ? "#define USE_BATCHING_COLOR" : "", e.instancing ? "#define USE_INSTANCING" : "", e.instancingColor ? "#define USE_INSTANCING_COLOR" : "", e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", e.useFog && e.fog ? "#define USE_FOG" : "", e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "", e.map ? "#define USE_MAP" : "", e.envMap ? "#define USE_ENVMAP" : "", e.envMap ? "#define " + u : "", e.lightMap ? "#define USE_LIGHTMAP" : "", e.aoMap ? "#define USE_AOMAP" : "", e.bumpMap ? "#define USE_BUMPMAP" : "", e.normalMap ? "#define USE_NORMALMAP" : "", e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", e.emissiveMap ? "#define USE_EMISSIVEMAP" : "", e.anisotropy ? "#define USE_ANISOTROPY" : "", e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", e.specularMap ? "#define USE_SPECULARMAP" : "", e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", e.metalnessMap ? "#define USE_METALNESSMAP" : "", e.alphaMap ? "#define USE_ALPHAMAP" : "", e.alphaHash ? "#define USE_ALPHAHASH" : "", e.transmission ? "#define USE_TRANSMISSION" : "", e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", e.thicknessMap ? "#define USE_THICKNESSMAP" : "", e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", e.mapUv ? "#define MAP_UV " + e.mapUv : "", e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "", e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "", e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "", e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "", e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "", e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "", e.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv : "", e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "", e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "", e.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv : "", e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "", e.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv : "", e.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv : "", e.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv : "", e.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv : "", e.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv : "", e.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv : "", e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "", e.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv : "", e.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv : "", e.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv : "", e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "", e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "", e.vertexColors ? "#define USE_COLOR" : "", e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", e.vertexUv1s ? "#define USE_UV1" : "", e.vertexUv2s ? "#define USE_UV2" : "", e.vertexUv3s ? "#define USE_UV3" : "", e.pointsUvs ? "#define USE_POINTS_UV" : "", e.flatShading ? "#define FLAT_SHADED" : "", e.skinning ? "#define USE_SKINNING" : "", e.morphTargets ? "#define USE_MORPHTARGETS" : "", e.morphNormals && e.flatShading === !1 ? "#define USE_MORPHNORMALS" : "", e.morphColors ? "#define USE_MORPHCOLORS" : "", e.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride : "", e.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount : "", e.doubleSided ? "#define DOUBLE_SIDED" : "", e.flipSided ? "#define FLIP_SIDED" : "", e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", e.shadowMapEnabled ? "#define " + p : "", e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", e.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(oa).join(`
`), m = [U2(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, y, e.useFog && e.fog ? "#define USE_FOG" : "", e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "", e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", e.map ? "#define USE_MAP" : "", e.matcap ? "#define USE_MATCAP" : "", e.envMap ? "#define USE_ENVMAP" : "", e.envMap ? "#define " + f : "", e.envMap ? "#define " + u : "", e.envMap ? "#define " + l : "", c ? "#define CUBEUV_TEXEL_WIDTH " + c.texelWidth : "", c ? "#define CUBEUV_TEXEL_HEIGHT " + c.texelHeight : "", c ? "#define CUBEUV_MAX_MIP " + c.maxMip + ".0" : "", e.lightMap ? "#define USE_LIGHTMAP" : "", e.aoMap ? "#define USE_AOMAP" : "", e.bumpMap ? "#define USE_BUMPMAP" : "", e.normalMap ? "#define USE_NORMALMAP" : "", e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", e.emissiveMap ? "#define USE_EMISSIVEMAP" : "", e.anisotropy ? "#define USE_ANISOTROPY" : "", e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", e.clearcoat ? "#define USE_CLEARCOAT" : "", e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", e.dispersion ? "#define USE_DISPERSION" : "", e.iridescence ? "#define USE_IRIDESCENCE" : "", e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", e.specularMap ? "#define USE_SPECULARMAP" : "", e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", e.metalnessMap ? "#define USE_METALNESSMAP" : "", e.alphaMap ? "#define USE_ALPHAMAP" : "", e.alphaTest ? "#define USE_ALPHATEST" : "", e.alphaHash ? "#define USE_ALPHAHASH" : "", e.sheen ? "#define USE_SHEEN" : "", e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", e.transmission ? "#define USE_TRANSMISSION" : "", e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", e.thicknessMap ? "#define USE_THICKNESSMAP" : "", e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "", e.vertexColors || e.instancingColor || e.batchingColor ? "#define USE_COLOR" : "", e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", e.vertexUv1s ? "#define USE_UV1" : "", e.vertexUv2s ? "#define USE_UV2" : "", e.vertexUv3s ? "#define USE_UV3" : "", e.pointsUvs ? "#define USE_POINTS_UV" : "", e.gradientMap ? "#define USE_GRADIENTMAP" : "", e.flatShading ? "#define FLAT_SHADED" : "", e.doubleSided ? "#define DOUBLE_SIDED" : "", e.flipSided ? "#define FLIP_SIDED" : "", e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", e.shadowMapEnabled ? "#define " + p : "", e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", e.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", e.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", e.toneMapping !== Di ? "#define TONE_MAPPING" : "", e.toneMapping !== Di ? Xt.tonemapping_pars_fragment : "", e.toneMapping !== Di ? s4("toneMapping", e.toneMapping) : "", e.dithering ? "#define DITHERING" : "", e.opaque ? "#define OPAQUE" : "", Xt.colorspace_pars_fragment, r4("linearToOutputTexel", e.outputColorSpace), a4(), e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "", `
`].filter(oa).join(`
`)), s = Cl(s), s = I2(s, e), s = V2(s, e), a = Cl(a), a = I2(a, e), a = V2(a, e), s = N2(s), a = N2(a), e.isRawShaderMaterial !== !0 && (x = `#version 300 es
`, d = [h, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + d, m = ["#define varying in", e.glslVersion === al ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", e.glslVersion === al ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + m);
        let E = x + d + s,
            b = x + m + a,
            S = S2(o, o.VERTEX_SHADER, E),
            v = S2(o, o.FRAGMENT_SHADER, b);
        o.attachShader(g, S), o.attachShader(g, v), e.index0AttributeName !== void 0 ? o.bindAttribLocation(g, 0, e.index0AttributeName) : e.morphTargets === !0 && o.bindAttribLocation(g, 0, "position"), o.linkProgram(g);

        function L(V) {
            if (i.debug.checkShaderErrors) {
                let O = o.getProgramInfoLog(g) || "",
                    H = o.getShaderInfoLog(S) || "",
                    W = o.getShaderInfoLog(v) || "",
                    Q = O.trim(),
                    Z = H.trim(),
                    pt = W.trim(),
                    $ = !0,
                    tt = !0;
                if (o.getProgramParameter(g, o.LINK_STATUS) === !1)
                    if ($ = !1, typeof i.debug.onShaderError == "function") i.debug.onShaderError(o, g, S, v);
                    else {
                        let J = D2(o, S, "vertex"),
                            Rt = D2(o, v, "fragment");
                        console.error("THREE.WebGLProgram: Shader Error " + o.getError() + " - VALIDATE_STATUS " + o.getProgramParameter(g, o.VALIDATE_STATUS) + `

Material Name: ` + V.name + `
Material Type: ` + V.type + `

Program Info Log: ` + Q + `
` + J + `
` + Rt)
                    }
                else Q !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", Q) : (Z === "" || pt === "") && (tt = !1);
                tt && (V.diagnostics = {
                    runnable: $,
                    programLog: Q,
                    vertexShader: {
                        log: Z,
                        prefix: d
                    },
                    fragmentShader: {
                        log: pt,
                        prefix: m
                    }
                })
            }
            o.deleteShader(S), o.deleteShader(v), I = new zr(o, g), C = u4(o, g)
        }
        let I;
        this.getUniforms = function() {
            return I === void 0 && L(this), I
        };
        let C;
        this.getAttributes = function() {
            return C === void 0 && L(this), C
        };
        let _ = e.rendererExtensionParallelShaderCompile === !1;
        return this.isReady = function() {
            return _ === !1 && (_ = o.getProgramParameter(g, e4)), _
        }, this.destroy = function() {
            n.releaseStatesOfProgram(this), o.deleteProgram(g), this.program = void 0
        }, this.type = e.shaderType, this.name = e.shaderName, this.id = n4++, this.cacheKey = t, this.usedTimes = 1, this.program = g, this.vertexShader = S, this.fragmentShader = v, this
    }
    var T4 = 0,
        Rl = class {
            constructor() {
                this.shaderCache = new Map, this.materialCache = new Map
            }
            update(t) {
                let e = t.vertexShader,
                    n = t.fragmentShader,
                    o = this._getShaderStage(e),
                    r = this._getShaderStage(n),
                    s = this._getShaderCacheForMaterial(t);
                return s.has(o) === !1 && (s.add(o), o.usedTimes++), s.has(r) === !1 && (s.add(r), r.usedTimes++), this
            }
            remove(t) {
                let e = this.materialCache.get(t);
                for (let n of e) n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
                return this.materialCache.delete(t), this
            }
            getVertexShaderID(t) {
                return this._getShaderStage(t.vertexShader).id
            }
            getFragmentShaderID(t) {
                return this._getShaderStage(t.fragmentShader).id
            }
            dispose() {
                this.shaderCache.clear(), this.materialCache.clear()
            }
            _getShaderCacheForMaterial(t) {
                let e = this.materialCache,
                    n = e.get(t);
                return n === void 0 && (n = new Set, e.set(t, n)), n
            }
            _getShaderStage(t) {
                let e = this.shaderCache,
                    n = e.get(t);
                return n === void 0 && (n = new vl(t), e.set(t, n)), n
            }
        },
        vl = class {
            constructor(t) {
                this.id = T4++, this.code = t, this.usedTimes = 0
            }
        };

    function _4(i, t, e, n, o, r, s) {
        let a = new Es,
            p = new Rl,
            f = new Set,
            u = [],
            l = o.logarithmicDepthBuffer,
            c = o.vertexTextures,
            h = o.precision,
            y = {
                MeshDepthMaterial: "depth",
                MeshDistanceMaterial: "distanceRGBA",
                MeshNormalMaterial: "normal",
                MeshBasicMaterial: "basic",
                MeshLambertMaterial: "lambert",
                MeshPhongMaterial: "phong",
                MeshToonMaterial: "toon",
                MeshStandardMaterial: "physical",
                MeshPhysicalMaterial: "physical",
                MeshMatcapMaterial: "matcap",
                LineBasicMaterial: "basic",
                LineDashedMaterial: "dashed",
                PointsMaterial: "points",
                ShadowMaterial: "shadow",
                SpriteMaterial: "sprite"
            };

        function g(C) {
            return f.add(C), C === 0 ? "uv" : `uv${C}`
        }

        function d(C, _, V, O, H) {
            let W = O.fog,
                Q = H.geometry,
                Z = C.isMeshStandardMaterial ? O.environment : null,
                pt = (C.isMeshStandardMaterial ? e : t).get(C.envMap || Z),
                $ = pt && pt.mapping === Js ? pt.image.height : null,
                tt = y[C.type];
            C.precision !== null && (h = o.getMaxPrecision(C.precision), h !== C.precision && console.warn("THREE.WebGLProgram.getParameters:", C.precision, "not supported, using", h, "instead."));
            let J = Q.morphAttributes.position || Q.morphAttributes.normal || Q.morphAttributes.color,
                Rt = J !== void 0 ? J.length : 0,
                Gt = 0;
            Q.morphAttributes.position !== void 0 && (Gt = 1), Q.morphAttributes.normal !== void 0 && (Gt = 2), Q.morphAttributes.color !== void 0 && (Gt = 3);
            let pe, me, ie, X;
            if (tt) {
                let ue = pi[tt];
                pe = ue.vertexShader, me = ue.fragmentShader
            } else pe = C.vertexShader, me = C.fragmentShader, p.update(C), ie = p.getVertexShaderID(C), X = p.getFragmentShaderID(C);
            let j = i.getRenderTarget(),
                Et = i.state.buffers.depth.getReversed(),
                vt = H.isInstancedMesh === !0,
                Ct = H.isBatchedMesh === !0,
                Yt = !!C.map,
                nt = !!C.matcap,
                R = !!pt,
                lt = !!C.aoMap,
                it = !!C.lightMap,
                ut = !!C.bumpMap,
                ht = !!C.normalMap,
                zt = !!C.displacementMap,
                dt = !!C.emissiveMap,
                It = !!C.metalnessMap,
                de = !!C.roughnessMap,
                De = C.anisotropy > 0,
                M = C.clearcoat > 0,
                w = C.dispersion > 0,
                B = C.iridescence > 0,
                q = C.sheen > 0,
                K = C.transmission > 0,
                G = De && !!C.anisotropyMap,
                Vt = M && !!C.clearcoatMap,
                ft = M && !!C.clearcoatNormalMap,
                Lt = M && !!C.clearcoatRoughnessMap,
                St = B && !!C.iridescenceMap,
                rt = B && !!C.iridescenceThicknessMap,
                wt = q && !!C.sheenColorMap,
                Ht = q && !!C.sheenRoughnessMap,
                Mt = !!C.specularMap,
                gt = !!C.specularColorMap,
                qt = !!C.specularIntensityMap,
                N = K && !!C.transmissionMap,
                st = K && !!C.thicknessMap,
                ct = !!C.gradientMap,
                Tt = !!C.alphaMap,
                et = C.alphaTest > 0,
                Y = !!C.alphaHash,
                At = !!C.extensions,
                Wt = Di;
            C.toneMapped && (j === null || j.isXRRenderTarget === !0) && (Wt = i.toneMapping);
            let Te = {
                shaderID: tt,
                shaderType: C.type,
                shaderName: C.name,
                vertexShader: pe,
                fragmentShader: me,
                defines: C.defines,
                customVertexShaderID: ie,
                customFragmentShaderID: X,
                isRawShaderMaterial: C.isRawShaderMaterial === !0,
                glslVersion: C.glslVersion,
                precision: h,
                batching: Ct,
                batchingColor: Ct && H._colorsTexture !== null,
                instancing: vt,
                instancingColor: vt && H.instanceColor !== null,
                instancingMorph: vt && H.morphTexture !== null,
                supportsVertexTextures: c,
                outputColorSpace: j === null ? i.outputColorSpace : j.isXRRenderTarget === !0 ? j.texture.colorSpace : Ge,
                alphaToCoverage: !!C.alphaToCoverage,
                map: Yt,
                matcap: nt,
                envMap: R,
                envMapMode: R && pt.mapping,
                envMapCubeUVHeight: $,
                aoMap: lt,
                lightMap: it,
                bumpMap: ut,
                normalMap: ht,
                displacementMap: c && zt,
                emissiveMap: dt,
                normalMapObjectSpace: ht && C.normalMapType === Kh,
                normalMapTangentSpace: ht && C.normalMapType === rl,
                metalnessMap: It,
                roughnessMap: de,
                anisotropy: De,
                anisotropyMap: G,
                clearcoat: M,
                clearcoatMap: Vt,
                clearcoatNormalMap: ft,
                clearcoatRoughnessMap: Lt,
                dispersion: w,
                iridescence: B,
                iridescenceMap: St,
                iridescenceThicknessMap: rt,
                sheen: q,
                sheenColorMap: wt,
                sheenRoughnessMap: Ht,
                specularMap: Mt,
                specularColorMap: gt,
                specularIntensityMap: qt,
                transmission: K,
                transmissionMap: N,
                thicknessMap: st,
                gradientMap: ct,
                opaque: C.transparent === !1 && C.blending === xo && C.alphaToCoverage === !1,
                alphaMap: Tt,
                alphaTest: et,
                alphaHash: Y,
                combine: C.combine,
                mapUv: Yt && g(C.map.channel),
                aoMapUv: lt && g(C.aoMap.channel),
                lightMapUv: it && g(C.lightMap.channel),
                bumpMapUv: ut && g(C.bumpMap.channel),
                normalMapUv: ht && g(C.normalMap.channel),
                displacementMapUv: zt && g(C.displacementMap.channel),
                emissiveMapUv: dt && g(C.emissiveMap.channel),
                metalnessMapUv: It && g(C.metalnessMap.channel),
                roughnessMapUv: de && g(C.roughnessMap.channel),
                anisotropyMapUv: G && g(C.anisotropyMap.channel),
                clearcoatMapUv: Vt && g(C.clearcoatMap.channel),
                clearcoatNormalMapUv: ft && g(C.clearcoatNormalMap.channel),
                clearcoatRoughnessMapUv: Lt && g(C.clearcoatRoughnessMap.channel),
                iridescenceMapUv: St && g(C.iridescenceMap.channel),
                iridescenceThicknessMapUv: rt && g(C.iridescenceThicknessMap.channel),
                sheenColorMapUv: wt && g(C.sheenColorMap.channel),
                sheenRoughnessMapUv: Ht && g(C.sheenRoughnessMap.channel),
                specularMapUv: Mt && g(C.specularMap.channel),
                specularColorMapUv: gt && g(C.specularColorMap.channel),
                specularIntensityMapUv: qt && g(C.specularIntensityMap.channel),
                transmissionMapUv: N && g(C.transmissionMap.channel),
                thicknessMapUv: st && g(C.thicknessMap.channel),
                alphaMapUv: Tt && g(C.alphaMap.channel),
                vertexTangents: !!Q.attributes.tangent && (ht || De),
                vertexColors: C.vertexColors,
                vertexAlphas: C.vertexColors === !0 && !!Q.attributes.color && Q.attributes.color.itemSize === 4,
                pointsUvs: H.isPoints === !0 && !!Q.attributes.uv && (Yt || Tt),
                fog: !!W,
                useFog: C.fog === !0,
                fogExp2: !!W && W.isFogExp2,
                flatShading: C.flatShading === !0 && C.wireframe === !1,
                sizeAttenuation: C.sizeAttenuation === !0,
                logarithmicDepthBuffer: l,
                reversedDepthBuffer: Et,
                skinning: H.isSkinnedMesh === !0,
                morphTargets: Q.morphAttributes.position !== void 0,
                morphNormals: Q.morphAttributes.normal !== void 0,
                morphColors: Q.morphAttributes.color !== void 0,
                morphTargetsCount: Rt,
                morphTextureStride: Gt,
                numDirLights: _.directional.length,
                numPointLights: _.point.length,
                numSpotLights: _.spot.length,
                numSpotLightMaps: _.spotLightMap.length,
                numRectAreaLights: _.rectArea.length,
                numHemiLights: _.hemi.length,
                numDirLightShadows: _.directionalShadowMap.length,
                numPointLightShadows: _.pointShadowMap.length,
                numSpotLightShadows: _.spotShadowMap.length,
                numSpotLightShadowsWithMaps: _.numSpotLightShadowsWithMaps,
                numLightProbes: _.numLightProbes,
                numClippingPlanes: s.numPlanes,
                numClipIntersection: s.numIntersection,
                dithering: C.dithering,
                shadowMapEnabled: i.shadowMap.enabled && V.length > 0,
                shadowMapType: i.shadowMap.type,
                toneMapping: Wt,
                decodeVideoTexture: Yt && C.map.isVideoTexture === !0 && jt.getTransfer(C.map.colorSpace) === fe,
                decodeVideoTextureEmissive: dt && C.emissiveMap.isVideoTexture === !0 && jt.getTransfer(C.emissiveMap.colorSpace) === fe,
                premultipliedAlpha: C.premultipliedAlpha,
                doubleSided: C.side === Ze,
                flipSided: C.side === on,
                useDepthPacking: C.depthPacking >= 0,
                depthPacking: C.depthPacking || 0,
                index0AttributeName: C.index0AttributeName,
                extensionClipCullDistance: At && C.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
                extensionMultiDraw: (At && C.extensions.multiDraw === !0 || Ct) && n.has("WEBGL_multi_draw"),
                rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
                customProgramCacheKey: C.customProgramCacheKey()
            };
            return Te.vertexUv1s = f.has(1), Te.vertexUv2s = f.has(2), Te.vertexUv3s = f.has(3), f.clear(), Te
        }

        function m(C) {
            let _ = [];
            if (C.shaderID ? _.push(C.shaderID) : (_.push(C.customVertexShaderID), _.push(C.customFragmentShaderID)), C.defines !== void 0)
                for (let V in C.defines) _.push(V), _.push(C.defines[V]);
            return C.isRawShaderMaterial === !1 && (x(_, C), E(_, C), _.push(i.outputColorSpace)), _.push(C.customProgramCacheKey), _.join()
        }

        function x(C, _) {
            C.push(_.precision), C.push(_.outputColorSpace), C.push(_.envMapMode), C.push(_.envMapCubeUVHeight), C.push(_.mapUv), C.push(_.alphaMapUv), C.push(_.lightMapUv), C.push(_.aoMapUv), C.push(_.bumpMapUv), C.push(_.normalMapUv), C.push(_.displacementMapUv), C.push(_.emissiveMapUv), C.push(_.metalnessMapUv), C.push(_.roughnessMapUv), C.push(_.anisotropyMapUv), C.push(_.clearcoatMapUv), C.push(_.clearcoatNormalMapUv), C.push(_.clearcoatRoughnessMapUv), C.push(_.iridescenceMapUv), C.push(_.iridescenceThicknessMapUv), C.push(_.sheenColorMapUv), C.push(_.sheenRoughnessMapUv), C.push(_.specularMapUv), C.push(_.specularColorMapUv), C.push(_.specularIntensityMapUv), C.push(_.transmissionMapUv), C.push(_.thicknessMapUv), C.push(_.combine), C.push(_.fogExp2), C.push(_.sizeAttenuation), C.push(_.morphTargetsCount), C.push(_.morphAttributeCount), C.push(_.numDirLights), C.push(_.numPointLights), C.push(_.numSpotLights), C.push(_.numSpotLightMaps), C.push(_.numHemiLights), C.push(_.numRectAreaLights), C.push(_.numDirLightShadows), C.push(_.numPointLightShadows), C.push(_.numSpotLightShadows), C.push(_.numSpotLightShadowsWithMaps), C.push(_.numLightProbes), C.push(_.shadowMapType), C.push(_.toneMapping), C.push(_.numClippingPlanes), C.push(_.numClipIntersection), C.push(_.depthPacking)
        }

        function E(C, _) {
            a.disableAll(), _.supportsVertexTextures && a.enable(0), _.instancing && a.enable(1), _.instancingColor && a.enable(2), _.instancingMorph && a.enable(3), _.matcap && a.enable(4), _.envMap && a.enable(5), _.normalMapObjectSpace && a.enable(6), _.normalMapTangentSpace && a.enable(7), _.clearcoat && a.enable(8), _.iridescence && a.enable(9), _.alphaTest && a.enable(10), _.vertexColors && a.enable(11), _.vertexAlphas && a.enable(12), _.vertexUv1s && a.enable(13), _.vertexUv2s && a.enable(14), _.vertexUv3s && a.enable(15), _.vertexTangents && a.enable(16), _.anisotropy && a.enable(17), _.alphaHash && a.enable(18), _.batching && a.enable(19), _.dispersion && a.enable(20), _.batchingColor && a.enable(21), _.gradientMap && a.enable(22), C.push(a.mask), a.disableAll(), _.fog && a.enable(0), _.useFog && a.enable(1), _.flatShading && a.enable(2), _.logarithmicDepthBuffer && a.enable(3), _.reversedDepthBuffer && a.enable(4), _.skinning && a.enable(5), _.morphTargets && a.enable(6), _.morphNormals && a.enable(7), _.morphColors && a.enable(8), _.premultipliedAlpha && a.enable(9), _.shadowMapEnabled && a.enable(10), _.doubleSided && a.enable(11), _.flipSided && a.enable(12), _.useDepthPacking && a.enable(13), _.dithering && a.enable(14), _.transmission && a.enable(15), _.sheen && a.enable(16), _.opaque && a.enable(17), _.pointsUvs && a.enable(18), _.decodeVideoTexture && a.enable(19), _.decodeVideoTextureEmissive && a.enable(20), _.alphaToCoverage && a.enable(21), C.push(a.mask)
        }

        function b(C) {
            let _ = y[C.type],
                V;
            if (_) {
                let O = pi[_];
                V = Vi.clone(O.uniforms)
            } else V = C.uniforms;
            return V
        }

        function S(C, _) {
            let V;
            for (let O = 0, H = u.length; O < H; O++) {
                let W = u[O];
                if (W.cacheKey === _) {
                    V = W, ++V.usedTimes;
                    break
                }
            }
            return V === void 0 && (V = new x4(i, _, C, r), u.push(V)), V
        }

        function v(C) {
            if (--C.usedTimes === 0) {
                let _ = u.indexOf(C);
                u[_] = u[u.length - 1], u.pop(), C.destroy()
            }
        }

        function L(C) {
            p.remove(C)
        }

        function I() {
            p.dispose()
        }
        return {
            getParameters: d,
            getProgramCacheKey: m,
            getUniforms: b,
            acquireProgram: S,
            releaseProgram: v,
            releaseShaderCache: L,
            programs: u,
            dispose: I
        }
    }

    function A4() {
        let i = new WeakMap;

        function t(s) {
            return i.has(s)
        }

        function e(s) {
            let a = i.get(s);
            return a === void 0 && (a = {}, i.set(s, a)), a
        }

        function n(s) {
            i.delete(s)
        }

        function o(s, a, p) {
            i.get(s)[a] = p
        }

        function r() {
            i = new WeakMap
        }
        return {
            has: t,
            get: e,
            remove: n,
            update: o,
            dispose: r
        }
    }

    function C4(i, t) {
        return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.material.id !== t.material.id ? i.material.id - t.material.id : i.z !== t.z ? i.z - t.z : i.id - t.id
    }

    function O2(i, t) {
        return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.z !== t.z ? t.z - i.z : i.id - t.id
    }

    function P2() {
        let i = [],
            t = 0,
            e = [],
            n = [],
            o = [];

        function r() {
            t = 0, e.length = 0, n.length = 0, o.length = 0
        }

        function s(l, c, h, y, g, d) {
            let m = i[t];
            return m === void 0 ? (m = {
                id: l.id,
                object: l,
                geometry: c,
                material: h,
                groupOrder: y,
                renderOrder: l.renderOrder,
                z: g,
                group: d
            }, i[t] = m) : (m.id = l.id, m.object = l, m.geometry = c, m.material = h, m.groupOrder = y, m.renderOrder = l.renderOrder, m.z = g, m.group = d), t++, m
        }

        function a(l, c, h, y, g, d) {
            let m = s(l, c, h, y, g, d);
            h.transmission > 0 ? n.push(m) : h.transparent === !0 ? o.push(m) : e.push(m)
        }

        function p(l, c, h, y, g, d) {
            let m = s(l, c, h, y, g, d);
            h.transmission > 0 ? n.unshift(m) : h.transparent === !0 ? o.unshift(m) : e.unshift(m)
        }

        function f(l, c) {
            e.length > 1 && e.sort(l || C4), n.length > 1 && n.sort(c || O2), o.length > 1 && o.sort(c || O2)
        }

        function u() {
            for (let l = t, c = i.length; l < c; l++) {
                let h = i[l];
                if (h.id === null) break;
                h.id = null, h.object = null, h.geometry = null, h.material = null, h.group = null
            }
        }
        return {
            opaque: e,
            transmissive: n,
            transparent: o,
            init: r,
            push: a,
            unshift: p,
            finish: u,
            sort: f
        }
    }

    function R4() {
        let i = new WeakMap;

        function t(n, o) {
            let r = i.get(n),
                s;
            return r === void 0 ? (s = new P2, i.set(n, [s])) : o >= r.length ? (s = new P2, r.push(s)) : s = r[o], s
        }

        function e() {
            i = new WeakMap
        }
        return {
            get: t,
            dispose: e
        }
    }

    function v4() {
        let i = {};
        return {
            get: function(t) {
                if (i[t.id] !== void 0) return i[t.id];
                let e;
                switch (t.type) {
                    case "DirectionalLight":
                        e = {
                            direction: new D,
                            color: new yt
                        };
                        break;
                    case "SpotLight":
                        e = {
                            position: new D,
                            direction: new D,
                            color: new yt,
                            distance: 0,
                            coneCos: 0,
                            penumbraCos: 0,
                            decay: 0
                        };
                        break;
                    case "PointLight":
                        e = {
                            position: new D,
                            color: new yt,
                            distance: 0,
                            decay: 0
                        };
                        break;
                    case "HemisphereLight":
                        e = {
                            direction: new D,
                            skyColor: new yt,
                            groundColor: new yt
                        };
                        break;
                    case "RectAreaLight":
                        e = {
                            color: new yt,
                            position: new D,
                            halfWidth: new D,
                            halfHeight: new D
                        };
                        break
                }
                return i[t.id] = e, e
            }
        }
    }

    function L4() {
        let i = {};
        return {
            get: function(t) {
                if (i[t.id] !== void 0) return i[t.id];
                let e;
                switch (t.type) {
                    case "DirectionalLight":
                        e = {
                            shadowIntensity: 1,
                            shadowBias: 0,
                            shadowNormalBias: 0,
                            shadowRadius: 1,
                            shadowMapSize: new at
                        };
                        break;
                    case "SpotLight":
                        e = {
                            shadowIntensity: 1,
                            shadowBias: 0,
                            shadowNormalBias: 0,
                            shadowRadius: 1,
                            shadowMapSize: new at
                        };
                        break;
                    case "PointLight":
                        e = {
                            shadowIntensity: 1,
                            shadowBias: 0,
                            shadowNormalBias: 0,
                            shadowRadius: 1,
                            shadowMapSize: new at,
                            shadowCameraNear: 1,
                            shadowCameraFar: 1e3
                        };
                        break
                }
                return i[t.id] = e, e
            }
        }
    }
    var S4 = 0;

    function M4(i, t) {
        return (t.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (i.map ? 1 : 0)
    }

    function D4(i) {
        let t = new v4,
            e = L4(),
            n = {
                version: 0,
                hash: {
                    directionalLength: -1,
                    pointLength: -1,
                    spotLength: -1,
                    rectAreaLength: -1,
                    hemiLength: -1,
                    numDirectionalShadows: -1,
                    numPointShadows: -1,
                    numSpotShadows: -1,
                    numSpotMaps: -1,
                    numLightProbes: -1
                },
                ambient: [0, 0, 0],
                probe: [],
                directional: [],
                directionalShadow: [],
                directionalShadowMap: [],
                directionalShadowMatrix: [],
                spot: [],
                spotLightMap: [],
                spotShadow: [],
                spotShadowMap: [],
                spotLightMatrix: [],
                rectArea: [],
                rectAreaLTC1: null,
                rectAreaLTC2: null,
                point: [],
                pointShadow: [],
                pointShadowMap: [],
                pointShadowMatrix: [],
                hemi: [],
                numSpotLightShadowsWithMaps: 0,
                numLightProbes: 0
            };
        for (let f = 0; f < 9; f++) n.probe.push(new D);
        let o = new D,
            r = new kt,
            s = new kt;

        function a(f) {
            let u = 0,
                l = 0,
                c = 0;
            for (let C = 0; C < 9; C++) n.probe[C].set(0, 0, 0);
            let h = 0,
                y = 0,
                g = 0,
                d = 0,
                m = 0,
                x = 0,
                E = 0,
                b = 0,
                S = 0,
                v = 0,
                L = 0;
            f.sort(M4);
            for (let C = 0, _ = f.length; C < _; C++) {
                let V = f[C],
                    O = V.color,
                    H = V.intensity,
                    W = V.distance,
                    Q = V.shadow && V.shadow.map ? V.shadow.map.texture : null;
                if (V.isAmbientLight) u += O.r * H, l += O.g * H, c += O.b * H;
                else if (V.isLightProbe) {
                    for (let Z = 0; Z < 9; Z++) n.probe[Z].addScaledVector(V.sh.coefficients[Z], H);
                    L++
                } else if (V.isDirectionalLight) {
                    let Z = t.get(V);
                    if (Z.color.copy(V.color).multiplyScalar(V.intensity), V.castShadow) {
                        let pt = V.shadow,
                            $ = e.get(V);
                        $.shadowIntensity = pt.intensity, $.shadowBias = pt.bias, $.shadowNormalBias = pt.normalBias, $.shadowRadius = pt.radius, $.shadowMapSize = pt.mapSize, n.directionalShadow[h] = $, n.directionalShadowMap[h] = Q, n.directionalShadowMatrix[h] = V.shadow.matrix, x++
                    }
                    n.directional[h] = Z, h++
                } else if (V.isSpotLight) {
                    let Z = t.get(V);
                    Z.position.setFromMatrixPosition(V.matrixWorld), Z.color.copy(O).multiplyScalar(H), Z.distance = W, Z.coneCos = Math.cos(V.angle), Z.penumbraCos = Math.cos(V.angle * (1 - V.penumbra)), Z.decay = V.decay, n.spot[g] = Z;
                    let pt = V.shadow;
                    if (V.map && (n.spotLightMap[S] = V.map, S++, pt.updateMatrices(V), V.castShadow && v++), n.spotLightMatrix[g] = pt.matrix, V.castShadow) {
                        let $ = e.get(V);
                        $.shadowIntensity = pt.intensity, $.shadowBias = pt.bias, $.shadowNormalBias = pt.normalBias, $.shadowRadius = pt.radius, $.shadowMapSize = pt.mapSize, n.spotShadow[g] = $, n.spotShadowMap[g] = Q, b++
                    }
                    g++
                } else if (V.isRectAreaLight) {
                    let Z = t.get(V);
                    Z.color.copy(O).multiplyScalar(H), Z.halfWidth.set(V.width * .5, 0, 0), Z.halfHeight.set(0, V.height * .5, 0), n.rectArea[d] = Z, d++
                } else if (V.isPointLight) {
                    let Z = t.get(V);
                    if (Z.color.copy(V.color).multiplyScalar(V.intensity), Z.distance = V.distance, Z.decay = V.decay, V.castShadow) {
                        let pt = V.shadow,
                            $ = e.get(V);
                        $.shadowIntensity = pt.intensity, $.shadowBias = pt.bias, $.shadowNormalBias = pt.normalBias, $.shadowRadius = pt.radius, $.shadowMapSize = pt.mapSize, $.shadowCameraNear = pt.camera.near, $.shadowCameraFar = pt.camera.far, n.pointShadow[y] = $, n.pointShadowMap[y] = Q, n.pointShadowMatrix[y] = V.shadow.matrix, E++
                    }
                    n.point[y] = Z, y++
                } else if (V.isHemisphereLight) {
                    let Z = t.get(V);
                    Z.skyColor.copy(V.color).multiplyScalar(H), Z.groundColor.copy(V.groundColor).multiplyScalar(H), n.hemi[m] = Z, m++
                }
            }
            d > 0 && (i.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = mt.LTC_FLOAT_1, n.rectAreaLTC2 = mt.LTC_FLOAT_2) : (n.rectAreaLTC1 = mt.LTC_HALF_1, n.rectAreaLTC2 = mt.LTC_HALF_2)), n.ambient[0] = u, n.ambient[1] = l, n.ambient[2] = c;
            let I = n.hash;
            (I.directionalLength !== h || I.pointLength !== y || I.spotLength !== g || I.rectAreaLength !== d || I.hemiLength !== m || I.numDirectionalShadows !== x || I.numPointShadows !== E || I.numSpotShadows !== b || I.numSpotMaps !== S || I.numLightProbes !== L) && (n.directional.length = h, n.spot.length = g, n.rectArea.length = d, n.point.length = y, n.hemi.length = m, n.directionalShadow.length = x, n.directionalShadowMap.length = x, n.pointShadow.length = E, n.pointShadowMap.length = E, n.spotShadow.length = b, n.spotShadowMap.length = b, n.directionalShadowMatrix.length = x, n.pointShadowMatrix.length = E, n.spotLightMatrix.length = b + S - v, n.spotLightMap.length = S, n.numSpotLightShadowsWithMaps = v, n.numLightProbes = L, I.directionalLength = h, I.pointLength = y, I.spotLength = g, I.rectAreaLength = d, I.hemiLength = m, I.numDirectionalShadows = x, I.numPointShadows = E, I.numSpotShadows = b, I.numSpotMaps = S, I.numLightProbes = L, n.version = S4++)
        }

        function p(f, u) {
            let l = 0,
                c = 0,
                h = 0,
                y = 0,
                g = 0,
                d = u.matrixWorldInverse;
            for (let m = 0, x = f.length; m < x; m++) {
                let E = f[m];
                if (E.isDirectionalLight) {
                    let b = n.directional[l];
                    b.direction.setFromMatrixPosition(E.matrixWorld), o.setFromMatrixPosition(E.target.matrixWorld), b.direction.sub(o), b.direction.transformDirection(d), l++
                } else if (E.isSpotLight) {
                    let b = n.spot[h];
                    b.position.setFromMatrixPosition(E.matrixWorld), b.position.applyMatrix4(d), b.direction.setFromMatrixPosition(E.matrixWorld), o.setFromMatrixPosition(E.target.matrixWorld), b.direction.sub(o), b.direction.transformDirection(d), h++
                } else if (E.isRectAreaLight) {
                    let b = n.rectArea[y];
                    b.position.setFromMatrixPosition(E.matrixWorld), b.position.applyMatrix4(d), s.identity(), r.copy(E.matrixWorld), r.premultiply(d), s.extractRotation(r), b.halfWidth.set(E.width * .5, 0, 0), b.halfHeight.set(0, E.height * .5, 0), b.halfWidth.applyMatrix4(s), b.halfHeight.applyMatrix4(s), y++
                } else if (E.isPointLight) {
                    let b = n.point[c];
                    b.position.setFromMatrixPosition(E.matrixWorld), b.position.applyMatrix4(d), c++
                } else if (E.isHemisphereLight) {
                    let b = n.hemi[g];
                    b.direction.setFromMatrixPosition(E.matrixWorld), b.direction.transformDirection(d), g++
                }
            }
        }
        return {
            setup: a,
            setupView: p,
            state: n
        }
    }

    function B2(i) {
        let t = new D4(i),
            e = [],
            n = [];

        function o(u) {
            f.camera = u, e.length = 0, n.length = 0
        }

        function r(u) {
            e.push(u)
        }

        function s(u) {
            n.push(u)
        }

        function a() {
            t.setup(e)
        }

        function p(u) {
            t.setupView(e, u)
        }
        let f = {
            lightsArray: e,
            shadowsArray: n,
            camera: null,
            lights: t,
            transmissionRenderTarget: {}
        };
        return {
            init: o,
            state: f,
            setupLights: a,
            setupLightsView: p,
            pushLight: r,
            pushShadow: s
        }
    }

    function I4(i) {
        let t = new WeakMap;

        function e(o, r = 0) {
            let s = t.get(o),
                a;
            return s === void 0 ? (a = new B2(i), t.set(o, [a])) : r >= s.length ? (a = new B2(i), s.push(a)) : a = s[r], a
        }

        function n() {
            t = new WeakMap
        }
        return {
            get: e,
            dispose: n
        }
    }
    var V4 = `void main() {
	gl_Position = vec4( position, 1.0 );
}`,
        N4 = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;

    function U4(i, t, e) {
        let n = new Rr,
            o = new at,
            r = new at,
            s = new se,
            a = new lp({
                depthPacking: Jh
            }),
            p = new cp,
            f = {},
            u = e.maxTextureSize,
            l = {
                [Fn]: on,
                [on]: Fn,
                [Ze]: Ze
            },
            c = new we({
                defines: {
                    VSM_SAMPLES: 8
                },
                uniforms: {
                    shadow_pass: {
                        value: null
                    },
                    resolution: {
                        value: new at
                    },
                    radius: {
                        value: 4
                    }
                },
                vertexShader: V4,
                fragmentShader: N4
            }),
            h = c.clone();
        h.defines.HORIZONTAL_PASS = 1;
        let y = new xe;
        y.setAttribute("position", new le(new Float32Array([-1, -1, .5, 3, -1, .5, -1, 3, .5]), 3));
        let g = new $t(y, c),
            d = this;
        this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = Zu;
        let m = this.type;
        this.render = function(v, L, I) {
            if (d.enabled === !1 || d.autoUpdate === !1 && d.needsUpdate === !1 || v.length === 0) return;
            let C = i.getRenderTarget(),
                _ = i.getActiveCubeFace(),
                V = i.getActiveMipmapLevel(),
                O = i.state;
            O.setBlending(zn), O.buffers.depth.getReversed() === !0 ? O.buffers.color.setClear(0, 0, 0, 0) : O.buffers.color.setClear(1, 1, 1, 1), O.buffers.depth.setTest(!0), O.setScissorTest(!1);
            let H = m !== ai && this.type === ai,
                W = m === ai && this.type !== ai;
            for (let Q = 0, Z = v.length; Q < Z; Q++) {
                let pt = v[Q],
                    $ = pt.shadow;
                if ($ === void 0) {
                    console.warn("THREE.WebGLShadowMap:", pt, "has no shadow.");
                    continue
                }
                if ($.autoUpdate === !1 && $.needsUpdate === !1) continue;
                o.copy($.mapSize);
                let tt = $.getFrameExtents();
                if (o.multiply(tt), r.copy($.mapSize), (o.x > u || o.y > u) && (o.x > u && (r.x = Math.floor(u / tt.x), o.x = r.x * tt.x, $.mapSize.x = r.x), o.y > u && (r.y = Math.floor(u / tt.y), o.y = r.y * tt.y, $.mapSize.y = r.y)), $.map === null || H === !0 || W === !0) {
                    let Rt = this.type !== ai ? {
                        minFilter: $e,
                        magFilter: $e
                    } : {};
                    $.map !== null && $.map.dispose(), $.map = new Fe(o.x, o.y, Rt), $.map.texture.name = pt.name + ".shadowMap", $.camera.updateProjectionMatrix()
                }
                i.setRenderTarget($.map), i.clear();
                let J = $.getViewportCount();
                for (let Rt = 0; Rt < J; Rt++) {
                    let Gt = $.getViewport(Rt);
                    s.set(r.x * Gt.x, r.y * Gt.y, r.x * Gt.z, r.y * Gt.w), O.viewport(s), $.updateMatrices(pt, Rt), n = $.getFrustum(), b(L, I, $.camera, pt, this.type)
                }
                $.isPointLightShadow !== !0 && this.type === ai && x($, I), $.needsUpdate = !1
            }
            m = this.type, d.needsUpdate = !1, i.setRenderTarget(C, _, V)
        };

        function x(v, L) {
            let I = t.update(g);
            c.defines.VSM_SAMPLES !== v.blurSamples && (c.defines.VSM_SAMPLES = v.blurSamples, h.defines.VSM_SAMPLES = v.blurSamples, c.needsUpdate = !0, h.needsUpdate = !0), v.mapPass === null && (v.mapPass = new Fe(o.x, o.y)), c.uniforms.shadow_pass.value = v.map.texture, c.uniforms.resolution.value = v.mapSize, c.uniforms.radius.value = v.radius, i.setRenderTarget(v.mapPass), i.clear(), i.renderBufferDirect(L, null, I, c, g, null), h.uniforms.shadow_pass.value = v.mapPass.texture, h.uniforms.resolution.value = v.mapSize, h.uniforms.radius.value = v.radius, i.setRenderTarget(v.map), i.clear(), i.renderBufferDirect(L, null, I, h, g, null)
        }

        function E(v, L, I, C) {
            let _ = null,
                V = I.isPointLight === !0 ? v.customDistanceMaterial : v.customDepthMaterial;
            if (V !== void 0) _ = V;
            else if (_ = I.isPointLight === !0 ? p : a, i.localClippingEnabled && L.clipShadows === !0 && Array.isArray(L.clippingPlanes) && L.clippingPlanes.length !== 0 || L.displacementMap && L.displacementScale !== 0 || L.alphaMap && L.alphaTest > 0 || L.map && L.alphaTest > 0 || L.alphaToCoverage === !0) {
                let O = _.uuid,
                    H = L.uuid,
                    W = f[O];
                W === void 0 && (W = {}, f[O] = W);
                let Q = W[H];
                Q === void 0 && (Q = _.clone(), W[H] = Q, L.addEventListener("dispose", S)), _ = Q
            }
            if (_.visible = L.visible, _.wireframe = L.wireframe, C === ai ? _.side = L.shadowSide !== null ? L.shadowSide : L.side : _.side = L.shadowSide !== null ? L.shadowSide : l[L.side], _.alphaMap = L.alphaMap, _.alphaTest = L.alphaToCoverage === !0 ? .5 : L.alphaTest, _.map = L.map, _.clipShadows = L.clipShadows, _.clippingPlanes = L.clippingPlanes, _.clipIntersection = L.clipIntersection, _.displacementMap = L.displacementMap, _.displacementScale = L.displacementScale, _.displacementBias = L.displacementBias, _.wireframeLinewidth = L.wireframeLinewidth, _.linewidth = L.linewidth, I.isPointLight === !0 && _.isMeshDistanceMaterial === !0) {
                let O = i.properties.get(_);
                O.light = I
            }
            return _
        }

        function b(v, L, I, C, _) {
            if (v.visible === !1) return;
            if (v.layers.test(L.layers) && (v.isMesh || v.isLine || v.isPoints) && (v.castShadow || v.receiveShadow && _ === ai) && (!v.frustumCulled || n.intersectsObject(v))) {
                v.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse, v.matrixWorld);
                let H = t.update(v),
                    W = v.material;
                if (Array.isArray(W)) {
                    let Q = H.groups;
                    for (let Z = 0, pt = Q.length; Z < pt; Z++) {
                        let $ = Q[Z],
                            tt = W[$.materialIndex];
                        if (tt && tt.visible) {
                            let J = E(v, tt, C, _);
                            v.onBeforeShadow(i, v, L, I, H, J, $), i.renderBufferDirect(I, null, H, J, v, $), v.onAfterShadow(i, v, L, I, H, J, $)
                        }
                    }
                } else if (W.visible) {
                    let Q = E(v, W, C, _);
                    v.onBeforeShadow(i, v, L, I, H, Q, null), i.renderBufferDirect(I, null, H, Q, v, null), v.onAfterShadow(i, v, L, I, H, Q, null)
                }
            }
            let O = v.children;
            for (let H = 0, W = O.length; H < W; H++) b(O[H], L, I, C, _)
        }

        function S(v) {
            v.target.removeEventListener("dispose", S);
            for (let I in f) {
                let C = f[I],
                    _ = v.target.uuid;
                _ in C && (C[_].dispose(), delete C[_])
            }
        }
    }
    var O4 = {
        [Tp]: _p,
        [Ap]: vp,
        [Cp]: Lp,
        [To]: Rp,
        [_p]: Tp,
        [vp]: Ap,
        [Lp]: Cp,
        [Rp]: To
    };

    function P4(i, t) {
        function e() {
            let N = !1,
                st = new se,
                ct = null,
                Tt = new se(0, 0, 0, 0);
            return {
                setMask: function(et) {
                    ct !== et && !N && (i.colorMask(et, et, et, et), ct = et)
                },
                setLocked: function(et) {
                    N = et
                },
                setClear: function(et, Y, At, Wt, Te) {
                    Te === !0 && (et *= Wt, Y *= Wt, At *= Wt), st.set(et, Y, At, Wt), Tt.equals(st) === !1 && (i.clearColor(et, Y, At, Wt), Tt.copy(st))
                },
                reset: function() {
                    N = !1, ct = null, Tt.set(-1, 0, 0, 0)
                }
            }
        }

        function n() {
            let N = !1,
                st = !1,
                ct = null,
                Tt = null,
                et = null;
            return {
                setReversed: function(Y) {
                    if (st !== Y) {
                        let At = t.get("EXT_clip_control");
                        Y ? At.clipControlEXT(At.LOWER_LEFT_EXT, At.ZERO_TO_ONE_EXT) : At.clipControlEXT(At.LOWER_LEFT_EXT, At.NEGATIVE_ONE_TO_ONE_EXT), st = Y;
                        let Wt = et;
                        et = null, this.setClear(Wt)
                    }
                },
                getReversed: function() {
                    return st
                },
                setTest: function(Y) {
                    Y ? j(i.DEPTH_TEST) : Et(i.DEPTH_TEST)
                },
                setMask: function(Y) {
                    ct !== Y && !N && (i.depthMask(Y), ct = Y)
                },
                setFunc: function(Y) {
                    if (st && (Y = O4[Y]), Tt !== Y) {
                        switch (Y) {
                            case Tp:
                                i.depthFunc(i.NEVER);
                                break;
                            case _p:
                                i.depthFunc(i.ALWAYS);
                                break;
                            case Ap:
                                i.depthFunc(i.LESS);
                                break;
                            case To:
                                i.depthFunc(i.LEQUAL);
                                break;
                            case Cp:
                                i.depthFunc(i.EQUAL);
                                break;
                            case Rp:
                                i.depthFunc(i.GEQUAL);
                                break;
                            case vp:
                                i.depthFunc(i.GREATER);
                                break;
                            case Lp:
                                i.depthFunc(i.NOTEQUAL);
                                break;
                            default:
                                i.depthFunc(i.LEQUAL)
                        }
                        Tt = Y
                    }
                },
                setLocked: function(Y) {
                    N = Y
                },
                setClear: function(Y) {
                    et !== Y && (st && (Y = 1 - Y), i.clearDepth(Y), et = Y)
                },
                reset: function() {
                    N = !1, ct = null, Tt = null, et = null, st = !1
                }
            }
        }

        function o() {
            let N = !1,
                st = null,
                ct = null,
                Tt = null,
                et = null,
                Y = null,
                At = null,
                Wt = null,
                Te = null;
            return {
                setTest: function(ue) {
                    N || (ue ? j(i.STENCIL_TEST) : Et(i.STENCIL_TEST))
                },
                setMask: function(ue) {
                    st !== ue && !N && (i.stencilMask(ue), st = ue)
                },
                setFunc: function(ue, yi, Qn) {
                    (ct !== ue || Tt !== yi || et !== Qn) && (i.stencilFunc(ue, yi, Qn), ct = ue, Tt = yi, et = Qn)
                },
                setOp: function(ue, yi, Qn) {
                    (Y !== ue || At !== yi || Wt !== Qn) && (i.stencilOp(ue, yi, Qn), Y = ue, At = yi, Wt = Qn)
                },
                setLocked: function(ue) {
                    N = ue
                },
                setClear: function(ue) {
                    Te !== ue && (i.clearStencil(ue), Te = ue)
                },
                reset: function() {
                    N = !1, st = null, ct = null, Tt = null, et = null, Y = null, At = null, Wt = null, Te = null
                }
            }
        }
        let r = new e,
            s = new n,
            a = new o,
            p = new WeakMap,
            f = new WeakMap,
            u = {},
            l = {},
            c = new WeakMap,
            h = [],
            y = null,
            g = !1,
            d = null,
            m = null,
            x = null,
            E = null,
            b = null,
            S = null,
            v = null,
            L = new yt(0, 0, 0),
            I = 0,
            C = !1,
            _ = null,
            V = null,
            O = null,
            H = null,
            W = null,
            Q = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
            Z = !1,
            pt = 0,
            $ = i.getParameter(i.VERSION);
        $.indexOf("WebGL") !== -1 ? (pt = parseFloat(/^WebGL (\d)/.exec($)[1]), Z = pt >= 1) : $.indexOf("OpenGL ES") !== -1 && (pt = parseFloat(/^OpenGL ES (\d)/.exec($)[1]), Z = pt >= 2);
        let tt = null,
            J = {},
            Rt = i.getParameter(i.SCISSOR_BOX),
            Gt = i.getParameter(i.VIEWPORT),
            pe = new se().fromArray(Rt),
            me = new se().fromArray(Gt);

        function ie(N, st, ct, Tt) {
            let et = new Uint8Array(4),
                Y = i.createTexture();
            i.bindTexture(N, Y), i.texParameteri(N, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(N, i.TEXTURE_MAG_FILTER, i.NEAREST);
            for (let At = 0; At < ct; At++) N === i.TEXTURE_3D || N === i.TEXTURE_2D_ARRAY ? i.texImage3D(st, 0, i.RGBA, 1, 1, Tt, 0, i.RGBA, i.UNSIGNED_BYTE, et) : i.texImage2D(st + At, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, et);
            return Y
        }
        let X = {};
        X[i.TEXTURE_2D] = ie(i.TEXTURE_2D, i.TEXTURE_2D, 1), X[i.TEXTURE_CUBE_MAP] = ie(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), X[i.TEXTURE_2D_ARRAY] = ie(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), X[i.TEXTURE_3D] = ie(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), s.setClear(1), a.setClear(0), j(i.DEPTH_TEST), s.setFunc(To), ut(!1), ht(Gu), j(i.CULL_FACE), lt(zn);

        function j(N) {
            u[N] !== !0 && (i.enable(N), u[N] = !0)
        }

        function Et(N) {
            u[N] !== !1 && (i.disable(N), u[N] = !1)
        }

        function vt(N, st) {
            return l[N] !== st ? (i.bindFramebuffer(N, st), l[N] = st, N === i.DRAW_FRAMEBUFFER && (l[i.FRAMEBUFFER] = st), N === i.FRAMEBUFFER && (l[i.DRAW_FRAMEBUFFER] = st), !0) : !1
        }

        function Ct(N, st) {
            let ct = h,
                Tt = !1;
            if (N) {
                ct = c.get(st), ct === void 0 && (ct = [], c.set(st, ct));
                let et = N.textures;
                if (ct.length !== et.length || ct[0] !== i.COLOR_ATTACHMENT0) {
                    for (let Y = 0, At = et.length; Y < At; Y++) ct[Y] = i.COLOR_ATTACHMENT0 + Y;
                    ct.length = et.length, Tt = !0
                }
            } else ct[0] !== i.BACK && (ct[0] = i.BACK, Tt = !0);
            Tt && i.drawBuffers(ct)
        }

        function Yt(N) {
            return y !== N ? (i.useProgram(N), y = N, !0) : !1
        }
        let nt = {
            [qi]: i.FUNC_ADD,
            [Sh]: i.FUNC_SUBTRACT,
            [Mh]: i.FUNC_REVERSE_SUBTRACT
        };
        nt[Dh] = i.MIN, nt[Ih] = i.MAX;
        let R = {
            [Vh]: i.ZERO,
            [Nh]: i.ONE,
            [Uh]: i.SRC_COLOR,
            [Xa]: i.SRC_ALPHA,
            [Fh]: i.SRC_ALPHA_SATURATE,
            [kh]: i.DST_COLOR,
            [Ph]: i.DST_ALPHA,
            [Oh]: i.ONE_MINUS_SRC_COLOR,
            [Ya]: i.ONE_MINUS_SRC_ALPHA,
            [Hh]: i.ONE_MINUS_DST_COLOR,
            [Bh]: i.ONE_MINUS_DST_ALPHA,
            [zh]: i.CONSTANT_COLOR,
            [$h]: i.ONE_MINUS_CONSTANT_COLOR,
            [Wh]: i.CONSTANT_ALPHA,
            [Gh]: i.ONE_MINUS_CONSTANT_ALPHA
        };

        function lt(N, st, ct, Tt, et, Y, At, Wt, Te, ue) {
            if (N === zn) {
                g === !0 && (Et(i.BLEND), g = !1);
                return
            }
            if (g === !1 && (j(i.BLEND), g = !0), N !== Lh) {
                if (N !== d || ue !== C) {
                    if ((m !== qi || b !== qi) && (i.blendEquation(i.FUNC_ADD), m = qi, b = qi), ue) switch (N) {
                        case xo:
                            i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
                            break;
                        case $n:
                            i.blendFunc(i.ONE, i.ONE);
                            break;
                        case qu:
                            i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
                            break;
                        case Qu:
                            i.blendFuncSeparate(i.DST_COLOR, i.ONE_MINUS_SRC_ALPHA, i.ZERO, i.ONE);
                            break;
                        default:
                            console.error("THREE.WebGLState: Invalid blending: ", N);
                            break
                    } else switch (N) {
                        case xo:
                            i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
                            break;
                        case $n:
                            i.blendFuncSeparate(i.SRC_ALPHA, i.ONE, i.ONE, i.ONE);
                            break;
                        case qu:
                            console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
                            break;
                        case Qu:
                            console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
                            break;
                        default:
                            console.error("THREE.WebGLState: Invalid blending: ", N);
                            break
                    }
                    x = null, E = null, S = null, v = null, L.set(0, 0, 0), I = 0, d = N, C = ue
                }
                return
            }
            et = et || st, Y = Y || ct, At = At || Tt, (st !== m || et !== b) && (i.blendEquationSeparate(nt[st], nt[et]), m = st, b = et), (ct !== x || Tt !== E || Y !== S || At !== v) && (i.blendFuncSeparate(R[ct], R[Tt], R[Y], R[At]), x = ct, E = Tt, S = Y, v = At), (Wt.equals(L) === !1 || Te !== I) && (i.blendColor(Wt.r, Wt.g, Wt.b, Te), L.copy(Wt), I = Te), d = N, C = !1
        }

        function it(N, st) {
            N.side === Ze ? Et(i.CULL_FACE) : j(i.CULL_FACE);
            let ct = N.side === on;
            st && (ct = !ct), ut(ct), N.blending === xo && N.transparent === !1 ? lt(zn) : lt(N.blending, N.blendEquation, N.blendSrc, N.blendDst, N.blendEquationAlpha, N.blendSrcAlpha, N.blendDstAlpha, N.blendColor, N.blendAlpha, N.premultipliedAlpha), s.setFunc(N.depthFunc), s.setTest(N.depthTest), s.setMask(N.depthWrite), r.setMask(N.colorWrite);
            let Tt = N.stencilWrite;
            a.setTest(Tt), Tt && (a.setMask(N.stencilWriteMask), a.setFunc(N.stencilFunc, N.stencilRef, N.stencilFuncMask), a.setOp(N.stencilFail, N.stencilZFail, N.stencilZPass)), dt(N.polygonOffset, N.polygonOffsetFactor, N.polygonOffsetUnits), N.alphaToCoverage === !0 ? j(i.SAMPLE_ALPHA_TO_COVERAGE) : Et(i.SAMPLE_ALPHA_TO_COVERAGE)
        }

        function ut(N) {
            _ !== N && (N ? i.frontFace(i.CW) : i.frontFace(i.CCW), _ = N)
        }

        function ht(N) {
            N !== Rh ? (j(i.CULL_FACE), N !== V && (N === Gu ? i.cullFace(i.BACK) : N === vh ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : Et(i.CULL_FACE), V = N
        }

        function zt(N) {
            N !== O && (Z && i.lineWidth(N), O = N)
        }

        function dt(N, st, ct) {
            N ? (j(i.POLYGON_OFFSET_FILL), (H !== st || W !== ct) && (i.polygonOffset(st, ct), H = st, W = ct)) : Et(i.POLYGON_OFFSET_FILL)
        }

        function It(N) {
            N ? j(i.SCISSOR_TEST) : Et(i.SCISSOR_TEST)
        }

        function de(N) {
            N === void 0 && (N = i.TEXTURE0 + Q - 1), tt !== N && (i.activeTexture(N), tt = N)
        }

        function De(N, st, ct) {
            ct === void 0 && (tt === null ? ct = i.TEXTURE0 + Q - 1 : ct = tt);
            let Tt = J[ct];
            Tt === void 0 && (Tt = {
                type: void 0,
                texture: void 0
            }, J[ct] = Tt), (Tt.type !== N || Tt.texture !== st) && (tt !== ct && (i.activeTexture(ct), tt = ct), i.bindTexture(N, st || X[N]), Tt.type = N, Tt.texture = st)
        }

        function M() {
            let N = J[tt];
            N !== void 0 && N.type !== void 0 && (i.bindTexture(N.type, null), N.type = void 0, N.texture = void 0)
        }

        function w() {
            try {
                i.compressedTexImage2D(...arguments)
            } catch (N) {
                console.error("THREE.WebGLState:", N)
            }
        }

        function B() {
            try {
                i.compressedTexImage3D(...arguments)
            } catch (N) {
                console.error("THREE.WebGLState:", N)
            }
        }

        function q() {
            try {
                i.texSubImage2D(...arguments)
            } catch (N) {
                console.error("THREE.WebGLState:", N)
            }
        }

        function K() {
            try {
                i.texSubImage3D(...arguments)
            } catch (N) {
                console.error("THREE.WebGLState:", N)
            }
        }

        function G() {
            try {
                i.compressedTexSubImage2D(...arguments)
            } catch (N) {
                console.error("THREE.WebGLState:", N)
            }
        }

        function Vt() {
            try {
                i.compressedTexSubImage3D(...arguments)
            } catch (N) {
                console.error("THREE.WebGLState:", N)
            }
        }

        function ft() {
            try {
                i.texStorage2D(...arguments)
            } catch (N) {
                console.error("THREE.WebGLState:", N)
            }
        }

        function Lt() {
            try {
                i.texStorage3D(...arguments)
            } catch (N) {
                console.error("THREE.WebGLState:", N)
            }
        }

        function St() {
            try {
                i.texImage2D(...arguments)
            } catch (N) {
                console.error("THREE.WebGLState:", N)
            }
        }

        function rt() {
            try {
                i.texImage3D(...arguments)
            } catch (N) {
                console.error("THREE.WebGLState:", N)
            }
        }

        function wt(N) {
            pe.equals(N) === !1 && (i.scissor(N.x, N.y, N.z, N.w), pe.copy(N))
        }

        function Ht(N) {
            me.equals(N) === !1 && (i.viewport(N.x, N.y, N.z, N.w), me.copy(N))
        }

        function Mt(N, st) {
            let ct = f.get(st);
            ct === void 0 && (ct = new WeakMap, f.set(st, ct));
            let Tt = ct.get(N);
            Tt === void 0 && (Tt = i.getUniformBlockIndex(st, N.name), ct.set(N, Tt))
        }

        function gt(N, st) {
            let Tt = f.get(st).get(N);
            p.get(st) !== Tt && (i.uniformBlockBinding(st, Tt, N.__bindingPointIndex), p.set(st, Tt))
        }

        function qt() {
            i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(!0, !0, !0, !0), i.clearColor(0, 0, 0, 0), i.depthMask(!0), i.depthFunc(i.LESS), s.setReversed(!1), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), u = {}, tt = null, J = {}, l = {}, c = new WeakMap, h = [], y = null, g = !1, d = null, m = null, x = null, E = null, b = null, S = null, v = null, L = new yt(0, 0, 0), I = 0, C = !1, _ = null, V = null, O = null, H = null, W = null, pe.set(0, 0, i.canvas.width, i.canvas.height), me.set(0, 0, i.canvas.width, i.canvas.height), r.reset(), s.reset(), a.reset()
        }
        return {
            buffers: {
                color: r,
                depth: s,
                stencil: a
            },
            enable: j,
            disable: Et,
            bindFramebuffer: vt,
            drawBuffers: Ct,
            useProgram: Yt,
            setBlending: lt,
            setMaterial: it,
            setFlipSided: ut,
            setCullFace: ht,
            setLineWidth: zt,
            setPolygonOffset: dt,
            setScissorTest: It,
            activeTexture: de,
            bindTexture: De,
            unbindTexture: M,
            compressedTexImage2D: w,
            compressedTexImage3D: B,
            texImage2D: St,
            texImage3D: rt,
            updateUBOMapping: Mt,
            uniformBlockBinding: gt,
            texStorage2D: ft,
            texStorage3D: Lt,
            texSubImage2D: q,
            texSubImage3D: K,
            compressedTexSubImage2D: G,
            compressedTexSubImage3D: Vt,
            scissor: wt,
            viewport: Ht,
            reset: qt
        }
    }

    function B4(i, t, e, n, o, r, s) {
        let a = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null,
            p = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent),
            f = new at,
            u = new WeakMap,
            l, c = new WeakMap,
            h = !1;
        try {
            h = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null
        } catch {}

        function y(M, w) {
            return h ? new OffscreenCanvas(M, w) : wr("canvas")
        }

        function g(M, w, B) {
            let q = 1,
                K = De(M);
            if ((K.width > B || K.height > B) && (q = B / Math.max(K.width, K.height)), q < 1)
                if (typeof HTMLImageElement < "u" && M instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && M instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && M instanceof ImageBitmap || typeof VideoFrame < "u" && M instanceof VideoFrame) {
                    let G = Math.floor(q * K.width),
                        Vt = Math.floor(q * K.height);
                    l === void 0 && (l = y(G, Vt));
                    let ft = w ? y(G, Vt) : l;
                    return ft.width = G, ft.height = Vt, ft.getContext("2d").drawImage(M, 0, 0, G, Vt), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + K.width + "x" + K.height + ") to (" + G + "x" + Vt + ")."), ft
                } else return "data" in M && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + K.width + "x" + K.height + ")."), M;
            return M
        }

        function d(M) {
            return M.generateMipmaps
        }

        function m(M) {
            i.generateMipmap(M)
        }

        function x(M) {
            return M.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : M.isWebGL3DRenderTarget ? i.TEXTURE_3D : M.isWebGLArrayRenderTarget || M.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D
        }

        function E(M, w, B, q, K = !1) {
            if (M !== null) {
                if (i[M] !== void 0) return i[M];
                console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + M + "'")
            }
            let G = w;
            if (w === i.RED && (B === i.FLOAT && (G = i.R32F), B === i.HALF_FLOAT && (G = i.R16F), B === i.UNSIGNED_BYTE && (G = i.R8)), w === i.RED_INTEGER && (B === i.UNSIGNED_BYTE && (G = i.R8UI), B === i.UNSIGNED_SHORT && (G = i.R16UI), B === i.UNSIGNED_INT && (G = i.R32UI), B === i.BYTE && (G = i.R8I), B === i.SHORT && (G = i.R16I), B === i.INT && (G = i.R32I)), w === i.RG && (B === i.FLOAT && (G = i.RG32F), B === i.HALF_FLOAT && (G = i.RG16F), B === i.UNSIGNED_BYTE && (G = i.RG8)), w === i.RG_INTEGER && (B === i.UNSIGNED_BYTE && (G = i.RG8UI), B === i.UNSIGNED_SHORT && (G = i.RG16UI), B === i.UNSIGNED_INT && (G = i.RG32UI), B === i.BYTE && (G = i.RG8I), B === i.SHORT && (G = i.RG16I), B === i.INT && (G = i.RG32I)), w === i.RGB_INTEGER && (B === i.UNSIGNED_BYTE && (G = i.RGB8UI), B === i.UNSIGNED_SHORT && (G = i.RGB16UI), B === i.UNSIGNED_INT && (G = i.RGB32UI), B === i.BYTE && (G = i.RGB8I), B === i.SHORT && (G = i.RGB16I), B === i.INT && (G = i.RGB32I)), w === i.RGBA_INTEGER && (B === i.UNSIGNED_BYTE && (G = i.RGBA8UI), B === i.UNSIGNED_SHORT && (G = i.RGBA16UI), B === i.UNSIGNED_INT && (G = i.RGBA32UI), B === i.BYTE && (G = i.RGBA8I), B === i.SHORT && (G = i.RGBA16I), B === i.INT && (G = i.RGBA32I)), w === i.RGB && (B === i.UNSIGNED_INT_5_9_9_9_REV && (G = i.RGB9_E5), B === i.UNSIGNED_INT_10F_11F_11F_REV && (G = i.R11F_G11F_B10F)), w === i.RGBA) {
                let Vt = K ? gs : jt.getTransfer(q);
                B === i.FLOAT && (G = i.RGBA32F), B === i.HALF_FLOAT && (G = i.RGBA16F), B === i.UNSIGNED_BYTE && (G = Vt === fe ? i.SRGB8_ALPHA8 : i.RGBA8), B === i.UNSIGNED_SHORT_4_4_4_4 && (G = i.RGBA4), B === i.UNSIGNED_SHORT_5_5_5_1 && (G = i.RGB5_A1)
            }
            return (G === i.R16F || G === i.R32F || G === i.RG16F || G === i.RG32F || G === i.RGBA16F || G === i.RGBA32F) && t.get("EXT_color_buffer_float"), G
        }

        function b(M, w) {
            let B;
            return M ? w === null || w === Ji || w === Pr ? B = i.DEPTH24_STENCIL8 : w === Dn ? B = i.DEPTH32F_STENCIL8 : w === Or && (B = i.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : w === null || w === Ji || w === Pr ? B = i.DEPTH_COMPONENT24 : w === Dn ? B = i.DEPTH_COMPONENT32F : w === Or && (B = i.DEPTH_COMPONENT16), B
        }

        function S(M, w) {
            return d(M) === !0 || M.isFramebufferTexture && M.minFilter !== $e && M.minFilter !== We ? Math.log2(Math.max(w.width, w.height)) + 1 : M.mipmaps !== void 0 && M.mipmaps.length > 0 ? M.mipmaps.length : M.isCompressedTexture && Array.isArray(M.image) ? w.mipmaps.length : 1
        }

        function v(M) {
            let w = M.target;
            w.removeEventListener("dispose", v), I(w), w.isVideoTexture && u.delete(w)
        }

        function L(M) {
            let w = M.target;
            w.removeEventListener("dispose", L), _(w)
        }

        function I(M) {
            let w = n.get(M);
            if (w.__webglInit === void 0) return;
            let B = M.source,
                q = c.get(B);
            if (q) {
                let K = q[w.__cacheKey];
                K.usedTimes--, K.usedTimes === 0 && C(M), Object.keys(q).length === 0 && c.delete(B)
            }
            n.remove(M)
        }

        function C(M) {
            let w = n.get(M);
            i.deleteTexture(w.__webglTexture);
            let B = M.source,
                q = c.get(B);
            delete q[w.__cacheKey], s.memory.textures--
        }

        function _(M) {
            let w = n.get(M);
            if (M.depthTexture && (M.depthTexture.dispose(), n.remove(M.depthTexture)), M.isWebGLCubeRenderTarget)
                for (let q = 0; q < 6; q++) {
                    if (Array.isArray(w.__webglFramebuffer[q]))
                        for (let K = 0; K < w.__webglFramebuffer[q].length; K++) i.deleteFramebuffer(w.__webglFramebuffer[q][K]);
                    else i.deleteFramebuffer(w.__webglFramebuffer[q]);
                    w.__webglDepthbuffer && i.deleteRenderbuffer(w.__webglDepthbuffer[q])
                } else {
                    if (Array.isArray(w.__webglFramebuffer))
                        for (let q = 0; q < w.__webglFramebuffer.length; q++) i.deleteFramebuffer(w.__webglFramebuffer[q]);
                    else i.deleteFramebuffer(w.__webglFramebuffer);
                    if (w.__webglDepthbuffer && i.deleteRenderbuffer(w.__webglDepthbuffer), w.__webglMultisampledFramebuffer && i.deleteFramebuffer(w.__webglMultisampledFramebuffer), w.__webglColorRenderbuffer)
                        for (let q = 0; q < w.__webglColorRenderbuffer.length; q++) w.__webglColorRenderbuffer[q] && i.deleteRenderbuffer(w.__webglColorRenderbuffer[q]);
                    w.__webglDepthRenderbuffer && i.deleteRenderbuffer(w.__webglDepthRenderbuffer)
                }
            let B = M.textures;
            for (let q = 0, K = B.length; q < K; q++) {
                let G = n.get(B[q]);
                G.__webglTexture && (i.deleteTexture(G.__webglTexture), s.memory.textures--), n.remove(B[q])
            }
            n.remove(M)
        }
        let V = 0;

        function O() {
            V = 0
        }

        function H() {
            let M = V;
            return M >= o.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + M + " texture units while this GPU supports only " + o.maxTextures), V += 1, M
        }

        function W(M) {
            let w = [];
            return w.push(M.wrapS), w.push(M.wrapT), w.push(M.wrapR || 0), w.push(M.magFilter), w.push(M.minFilter), w.push(M.anisotropy), w.push(M.internalFormat), w.push(M.format), w.push(M.type), w.push(M.generateMipmaps), w.push(M.premultiplyAlpha), w.push(M.flipY), w.push(M.unpackAlignment), w.push(M.colorSpace), w.join()
        }

        function Q(M, w) {
            let B = n.get(M);
            if (M.isVideoTexture && It(M), M.isRenderTargetTexture === !1 && M.isExternalTexture !== !0 && M.version > 0 && B.__version !== M.version) {
                let q = M.image;
                if (q === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
                else if (q.complete === !1) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
                else {
                    X(B, M, w);
                    return
                }
            } else M.isExternalTexture && (B.__webglTexture = M.sourceTexture ? M.sourceTexture : null);
            e.bindTexture(i.TEXTURE_2D, B.__webglTexture, i.TEXTURE0 + w)
        }

        function Z(M, w) {
            let B = n.get(M);
            if (M.isRenderTargetTexture === !1 && M.version > 0 && B.__version !== M.version) {
                X(B, M, w);
                return
            }
            e.bindTexture(i.TEXTURE_2D_ARRAY, B.__webglTexture, i.TEXTURE0 + w)
        }

        function pt(M, w) {
            let B = n.get(M);
            if (M.isRenderTargetTexture === !1 && M.version > 0 && B.__version !== M.version) {
                X(B, M, w);
                return
            }
            e.bindTexture(i.TEXTURE_3D, B.__webglTexture, i.TEXTURE0 + w)
        }

        function $(M, w) {
            let B = n.get(M);
            if (M.version > 0 && B.__version !== M.version) {
                j(B, M, w);
                return
            }
            e.bindTexture(i.TEXTURE_CUBE_MAP, B.__webglTexture, i.TEXTURE0 + w)
        }
        let tt = {
                [Jn]: i.REPEAT,
                [Yn]: i.CLAMP_TO_EDGE,
                [gr]: i.MIRRORED_REPEAT
            },
            J = {
                [$e]: i.NEAREST,
                [Pp]: i.NEAREST_MIPMAP_NEAREST,
                [Po]: i.NEAREST_MIPMAP_LINEAR,
                [We]: i.LINEAR,
                [Ur]: i.LINEAR_MIPMAP_NEAREST,
                [xn]: i.LINEAR_MIPMAP_LINEAR
            },
            Rt = {
                [t2]: i.NEVER,
                [s2]: i.ALWAYS,
                [e2]: i.LESS,
                [sl]: i.LEQUAL,
                [n2]: i.EQUAL,
                [r2]: i.GEQUAL,
                [i2]: i.GREATER,
                [o2]: i.NOTEQUAL
            };

        function Gt(M, w) {
            if (w.type === Dn && t.has("OES_texture_float_linear") === !1 && (w.magFilter === We || w.magFilter === Ur || w.magFilter === Po || w.magFilter === xn || w.minFilter === We || w.minFilter === Ur || w.minFilter === Po || w.minFilter === xn) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), i.texParameteri(M, i.TEXTURE_WRAP_S, tt[w.wrapS]), i.texParameteri(M, i.TEXTURE_WRAP_T, tt[w.wrapT]), (M === i.TEXTURE_3D || M === i.TEXTURE_2D_ARRAY) && i.texParameteri(M, i.TEXTURE_WRAP_R, tt[w.wrapR]), i.texParameteri(M, i.TEXTURE_MAG_FILTER, J[w.magFilter]), i.texParameteri(M, i.TEXTURE_MIN_FILTER, J[w.minFilter]), w.compareFunction && (i.texParameteri(M, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(M, i.TEXTURE_COMPARE_FUNC, Rt[w.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
                if (w.magFilter === $e || w.minFilter !== Po && w.minFilter !== xn || w.type === Dn && t.has("OES_texture_float_linear") === !1) return;
                if (w.anisotropy > 1 || n.get(w).__currentAnisotropy) {
                    let B = t.get("EXT_texture_filter_anisotropic");
                    i.texParameterf(M, B.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(w.anisotropy, o.getMaxAnisotropy())), n.get(w).__currentAnisotropy = w.anisotropy
                }
            }
        }

        function pe(M, w) {
            let B = !1;
            M.__webglInit === void 0 && (M.__webglInit = !0, w.addEventListener("dispose", v));
            let q = w.source,
                K = c.get(q);
            K === void 0 && (K = {}, c.set(q, K));
            let G = W(w);
            if (G !== M.__cacheKey) {
                K[G] === void 0 && (K[G] = {
                    texture: i.createTexture(),
                    usedTimes: 0
                }, s.memory.textures++, B = !0), K[G].usedTimes++;
                let Vt = K[M.__cacheKey];
                Vt !== void 0 && (K[M.__cacheKey].usedTimes--, Vt.usedTimes === 0 && C(w)), M.__cacheKey = G, M.__webglTexture = K[G].texture
            }
            return B
        }

        function me(M, w, B) {
            return Math.floor(Math.floor(M / B) / w)
        }

        function ie(M, w, B, q) {
            let G = M.updateRanges;
            if (G.length === 0) e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, w.width, w.height, B, q, w.data);
            else {
                G.sort((rt, wt) => rt.start - wt.start);
                let Vt = 0;
                for (let rt = 1; rt < G.length; rt++) {
                    let wt = G[Vt],
                        Ht = G[rt],
                        Mt = wt.start + wt.count,
                        gt = me(Ht.start, w.width, 4),
                        qt = me(wt.start, w.width, 4);
                    Ht.start <= Mt + 1 && gt === qt && me(Ht.start + Ht.count - 1, w.width, 4) === gt ? wt.count = Math.max(wt.count, Ht.start + Ht.count - wt.start) : (++Vt, G[Vt] = Ht)
                }
                G.length = Vt + 1;
                let ft = i.getParameter(i.UNPACK_ROW_LENGTH),
                    Lt = i.getParameter(i.UNPACK_SKIP_PIXELS),
                    St = i.getParameter(i.UNPACK_SKIP_ROWS);
                i.pixelStorei(i.UNPACK_ROW_LENGTH, w.width);
                for (let rt = 0, wt = G.length; rt < wt; rt++) {
                    let Ht = G[rt],
                        Mt = Math.floor(Ht.start / 4),
                        gt = Math.ceil(Ht.count / 4),
                        qt = Mt % w.width,
                        N = Math.floor(Mt / w.width),
                        st = gt,
                        ct = 1;
                    i.pixelStorei(i.UNPACK_SKIP_PIXELS, qt), i.pixelStorei(i.UNPACK_SKIP_ROWS, N), e.texSubImage2D(i.TEXTURE_2D, 0, qt, N, st, ct, B, q, w.data)
                }
                M.clearUpdateRanges(), i.pixelStorei(i.UNPACK_ROW_LENGTH, ft), i.pixelStorei(i.UNPACK_SKIP_PIXELS, Lt), i.pixelStorei(i.UNPACK_SKIP_ROWS, St)
            }
        }

        function X(M, w, B) {
            let q = i.TEXTURE_2D;
            (w.isDataArrayTexture || w.isCompressedArrayTexture) && (q = i.TEXTURE_2D_ARRAY), w.isData3DTexture && (q = i.TEXTURE_3D);
            let K = pe(M, w),
                G = w.source;
            e.bindTexture(q, M.__webglTexture, i.TEXTURE0 + B);
            let Vt = n.get(G);
            if (G.version !== Vt.__version || K === !0) {
                e.activeTexture(i.TEXTURE0 + B);
                let ft = jt.getPrimaries(jt.workingColorSpace),
                    Lt = w.colorSpace === Ii ? null : jt.getPrimaries(w.colorSpace),
                    St = w.colorSpace === Ii || ft === Lt ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
                i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, w.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, w.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, w.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, St);
                let rt = g(w.image, !1, o.maxTextureSize);
                rt = de(w, rt);
                let wt = r.convert(w.format, w.colorSpace),
                    Ht = r.convert(w.type),
                    Mt = E(w.internalFormat, wt, Ht, w.colorSpace, w.isVideoTexture);
                Gt(q, w);
                let gt, qt = w.mipmaps,
                    N = w.isVideoTexture !== !0,
                    st = Vt.__version === void 0 || K === !0,
                    ct = G.dataReady,
                    Tt = S(w, rt);
                if (w.isDepthTexture) Mt = b(w.format === Br, w.type), st && (N ? e.texStorage2D(i.TEXTURE_2D, 1, Mt, rt.width, rt.height) : e.texImage2D(i.TEXTURE_2D, 0, Mt, rt.width, rt.height, 0, wt, Ht, null));
                else if (w.isDataTexture)
                    if (qt.length > 0) {
                        N && st && e.texStorage2D(i.TEXTURE_2D, Tt, Mt, qt[0].width, qt[0].height);
                        for (let et = 0, Y = qt.length; et < Y; et++) gt = qt[et], N ? ct && e.texSubImage2D(i.TEXTURE_2D, et, 0, 0, gt.width, gt.height, wt, Ht, gt.data) : e.texImage2D(i.TEXTURE_2D, et, Mt, gt.width, gt.height, 0, wt, Ht, gt.data);
                        w.generateMipmaps = !1
                    } else N ? (st && e.texStorage2D(i.TEXTURE_2D, Tt, Mt, rt.width, rt.height), ct && ie(w, rt, wt, Ht)) : e.texImage2D(i.TEXTURE_2D, 0, Mt, rt.width, rt.height, 0, wt, Ht, rt.data);
                else if (w.isCompressedTexture)
                    if (w.isCompressedArrayTexture) {
                        N && st && e.texStorage3D(i.TEXTURE_2D_ARRAY, Tt, Mt, qt[0].width, qt[0].height, rt.depth);
                        for (let et = 0, Y = qt.length; et < Y; et++)
                            if (gt = qt[et], w.format !== Tn)
                                if (wt !== null)
                                    if (N) {
                                        if (ct)
                                            if (w.layerUpdates.size > 0) {
                                                let At = dl(gt.width, gt.height, w.format, w.type);
                                                for (let Wt of w.layerUpdates) {
                                                    let Te = gt.data.subarray(Wt * At / gt.data.BYTES_PER_ELEMENT, (Wt + 1) * At / gt.data.BYTES_PER_ELEMENT);
                                                    e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, et, 0, 0, Wt, gt.width, gt.height, 1, wt, Te)
                                                }
                                                w.clearLayerUpdates()
                                            } else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, et, 0, 0, 0, gt.width, gt.height, rt.depth, wt, gt.data)
                                    } else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY, et, Mt, gt.width, gt.height, rt.depth, 0, gt.data, 0, 0);
                        else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
                        else N ? ct && e.texSubImage3D(i.TEXTURE_2D_ARRAY, et, 0, 0, 0, gt.width, gt.height, rt.depth, wt, Ht, gt.data) : e.texImage3D(i.TEXTURE_2D_ARRAY, et, Mt, gt.width, gt.height, rt.depth, 0, wt, Ht, gt.data)
                    } else {
                        N && st && e.texStorage2D(i.TEXTURE_2D, Tt, Mt, qt[0].width, qt[0].height);
                        for (let et = 0, Y = qt.length; et < Y; et++) gt = qt[et], w.format !== Tn ? wt !== null ? N ? ct && e.compressedTexSubImage2D(i.TEXTURE_2D, et, 0, 0, gt.width, gt.height, wt, gt.data) : e.compressedTexImage2D(i.TEXTURE_2D, et, Mt, gt.width, gt.height, 0, gt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : N ? ct && e.texSubImage2D(i.TEXTURE_2D, et, 0, 0, gt.width, gt.height, wt, Ht, gt.data) : e.texImage2D(i.TEXTURE_2D, et, Mt, gt.width, gt.height, 0, wt, Ht, gt.data)
                    }
                else if (w.isDataArrayTexture)
                    if (N) {
                        if (st && e.texStorage3D(i.TEXTURE_2D_ARRAY, Tt, Mt, rt.width, rt.height, rt.depth), ct)
                            if (w.layerUpdates.size > 0) {
                                let et = dl(rt.width, rt.height, w.format, w.type);
                                for (let Y of w.layerUpdates) {
                                    let At = rt.data.subarray(Y * et / rt.data.BYTES_PER_ELEMENT, (Y + 1) * et / rt.data.BYTES_PER_ELEMENT);
                                    e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, Y, rt.width, rt.height, 1, wt, Ht, At)
                                }
                                w.clearLayerUpdates()
                            } else e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, rt.width, rt.height, rt.depth, wt, Ht, rt.data)
                    } else e.texImage3D(i.TEXTURE_2D_ARRAY, 0, Mt, rt.width, rt.height, rt.depth, 0, wt, Ht, rt.data);
                else if (w.isData3DTexture) N ? (st && e.texStorage3D(i.TEXTURE_3D, Tt, Mt, rt.width, rt.height, rt.depth), ct && e.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, rt.width, rt.height, rt.depth, wt, Ht, rt.data)) : e.texImage3D(i.TEXTURE_3D, 0, Mt, rt.width, rt.height, rt.depth, 0, wt, Ht, rt.data);
                else if (w.isFramebufferTexture) {
                    if (st)
                        if (N) e.texStorage2D(i.TEXTURE_2D, Tt, Mt, rt.width, rt.height);
                        else {
                            let et = rt.width,
                                Y = rt.height;
                            for (let At = 0; At < Tt; At++) e.texImage2D(i.TEXTURE_2D, At, Mt, et, Y, 0, wt, Ht, null), et >>= 1, Y >>= 1
                        }
                } else if (qt.length > 0) {
                    if (N && st) {
                        let et = De(qt[0]);
                        e.texStorage2D(i.TEXTURE_2D, Tt, Mt, et.width, et.height)
                    }
                    for (let et = 0, Y = qt.length; et < Y; et++) gt = qt[et], N ? ct && e.texSubImage2D(i.TEXTURE_2D, et, 0, 0, wt, Ht, gt) : e.texImage2D(i.TEXTURE_2D, et, Mt, wt, Ht, gt);
                    w.generateMipmaps = !1
                } else if (N) {
                    if (st) {
                        let et = De(rt);
                        e.texStorage2D(i.TEXTURE_2D, Tt, Mt, et.width, et.height)
                    }
                    ct && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, wt, Ht, rt)
                } else e.texImage2D(i.TEXTURE_2D, 0, Mt, wt, Ht, rt);
                d(w) && m(q), Vt.__version = G.version, w.onUpdate && w.onUpdate(w)
            }
            M.__version = w.version
        }

        function j(M, w, B) {
            if (w.image.length !== 6) return;
            let q = pe(M, w),
                K = w.source;
            e.bindTexture(i.TEXTURE_CUBE_MAP, M.__webglTexture, i.TEXTURE0 + B);
            let G = n.get(K);
            if (K.version !== G.__version || q === !0) {
                e.activeTexture(i.TEXTURE0 + B);
                let Vt = jt.getPrimaries(jt.workingColorSpace),
                    ft = w.colorSpace === Ii ? null : jt.getPrimaries(w.colorSpace),
                    Lt = w.colorSpace === Ii || Vt === ft ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
                i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, w.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, w.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, w.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Lt);
                let St = w.isCompressedTexture || w.image[0].isCompressedTexture,
                    rt = w.image[0] && w.image[0].isDataTexture,
                    wt = [];
                for (let Y = 0; Y < 6; Y++) !St && !rt ? wt[Y] = g(w.image[Y], !0, o.maxCubemapSize) : wt[Y] = rt ? w.image[Y].image : w.image[Y], wt[Y] = de(w, wt[Y]);
                let Ht = wt[0],
                    Mt = r.convert(w.format, w.colorSpace),
                    gt = r.convert(w.type),
                    qt = E(w.internalFormat, Mt, gt, w.colorSpace),
                    N = w.isVideoTexture !== !0,
                    st = G.__version === void 0 || q === !0,
                    ct = K.dataReady,
                    Tt = S(w, Ht);
                Gt(i.TEXTURE_CUBE_MAP, w);
                let et;
                if (St) {
                    N && st && e.texStorage2D(i.TEXTURE_CUBE_MAP, Tt, qt, Ht.width, Ht.height);
                    for (let Y = 0; Y < 6; Y++) {
                        et = wt[Y].mipmaps;
                        for (let At = 0; At < et.length; At++) {
                            let Wt = et[At];
                            w.format !== Tn ? Mt !== null ? N ? ct && e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Y, At, 0, 0, Wt.width, Wt.height, Mt, Wt.data) : e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Y, At, qt, Wt.width, Wt.height, 0, Wt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : N ? ct && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Y, At, 0, 0, Wt.width, Wt.height, Mt, gt, Wt.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Y, At, qt, Wt.width, Wt.height, 0, Mt, gt, Wt.data)
                        }
                    }
                } else {
                    if (et = w.mipmaps, N && st) {
                        et.length > 0 && Tt++;
                        let Y = De(wt[0]);
                        e.texStorage2D(i.TEXTURE_CUBE_MAP, Tt, qt, Y.width, Y.height)
                    }
                    for (let Y = 0; Y < 6; Y++)
                        if (rt) {
                            N ? ct && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Y, 0, 0, 0, wt[Y].width, wt[Y].height, Mt, gt, wt[Y].data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Y, 0, qt, wt[Y].width, wt[Y].height, 0, Mt, gt, wt[Y].data);
                            for (let At = 0; At < et.length; At++) {
                                let Te = et[At].image[Y].image;
                                N ? ct && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Y, At + 1, 0, 0, Te.width, Te.height, Mt, gt, Te.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Y, At + 1, qt, Te.width, Te.height, 0, Mt, gt, Te.data)
                            }
                        } else {
                            N ? ct && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Y, 0, 0, 0, Mt, gt, wt[Y]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Y, 0, qt, Mt, gt, wt[Y]);
                            for (let At = 0; At < et.length; At++) {
                                let Wt = et[At];
                                N ? ct && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Y, At + 1, 0, 0, Mt, gt, Wt.image[Y]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Y, At + 1, qt, Mt, gt, Wt.image[Y])
                            }
                        }
                }
                d(w) && m(i.TEXTURE_CUBE_MAP), G.__version = K.version, w.onUpdate && w.onUpdate(w)
            }
            M.__version = w.version
        }

        function Et(M, w, B, q, K, G) {
            let Vt = r.convert(B.format, B.colorSpace),
                ft = r.convert(B.type),
                Lt = E(B.internalFormat, Vt, ft, B.colorSpace),
                St = n.get(w),
                rt = n.get(B);
            if (rt.__renderTarget = w, !St.__hasExternalTextures) {
                let wt = Math.max(1, w.width >> G),
                    Ht = Math.max(1, w.height >> G);
                K === i.TEXTURE_3D || K === i.TEXTURE_2D_ARRAY ? e.texImage3D(K, G, Lt, wt, Ht, w.depth, 0, Vt, ft, null) : e.texImage2D(K, G, Lt, wt, Ht, 0, Vt, ft, null)
            }
            e.bindFramebuffer(i.FRAMEBUFFER, M), dt(w) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, q, K, rt.__webglTexture, 0, zt(w)) : (K === i.TEXTURE_2D || K >= i.TEXTURE_CUBE_MAP_POSITIVE_X && K <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, q, K, rt.__webglTexture, G), e.bindFramebuffer(i.FRAMEBUFFER, null)
        }

        function vt(M, w, B) {
            if (i.bindRenderbuffer(i.RENDERBUFFER, M), w.depthBuffer) {
                let q = w.depthTexture,
                    K = q && q.isDepthTexture ? q.type : null,
                    G = b(w.stencilBuffer, K),
                    Vt = w.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
                    ft = zt(w);
                dt(w) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, ft, G, w.width, w.height) : B ? i.renderbufferStorageMultisample(i.RENDERBUFFER, ft, G, w.width, w.height) : i.renderbufferStorage(i.RENDERBUFFER, G, w.width, w.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, Vt, i.RENDERBUFFER, M)
            } else {
                let q = w.textures;
                for (let K = 0; K < q.length; K++) {
                    let G = q[K],
                        Vt = r.convert(G.format, G.colorSpace),
                        ft = r.convert(G.type),
                        Lt = E(G.internalFormat, Vt, ft, G.colorSpace),
                        St = zt(w);
                    B && dt(w) === !1 ? i.renderbufferStorageMultisample(i.RENDERBUFFER, St, Lt, w.width, w.height) : dt(w) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, St, Lt, w.width, w.height) : i.renderbufferStorage(i.RENDERBUFFER, Lt, w.width, w.height)
                }
            }
            i.bindRenderbuffer(i.RENDERBUFFER, null)
        }

        function Ct(M, w) {
            if (w && w.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
            if (e.bindFramebuffer(i.FRAMEBUFFER, M), !(w.depthTexture && w.depthTexture.isDepthTexture)) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
            let q = n.get(w.depthTexture);
            q.__renderTarget = w, (!q.__webglTexture || w.depthTexture.image.width !== w.width || w.depthTexture.image.height !== w.height) && (w.depthTexture.image.width = w.width, w.depthTexture.image.height = w.height, w.depthTexture.needsUpdate = !0), Q(w.depthTexture, 0);
            let K = q.__webglTexture,
                G = zt(w);
            if (w.depthTexture.format === br) dt(w) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, K, 0, G) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, K, 0);
            else if (w.depthTexture.format === Br) dt(w) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, K, 0, G) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, K, 0);
            else throw new Error("Unknown depthTexture format")
        }

        function Yt(M) {
            let w = n.get(M),
                B = M.isWebGLCubeRenderTarget === !0;
            if (w.__boundDepthTexture !== M.depthTexture) {
                let q = M.depthTexture;
                if (w.__depthDisposeCallback && w.__depthDisposeCallback(), q) {
                    let K = () => {
                        delete w.__boundDepthTexture, delete w.__depthDisposeCallback, q.removeEventListener("dispose", K)
                    };
                    q.addEventListener("dispose", K), w.__depthDisposeCallback = K
                }
                w.__boundDepthTexture = q
            }
            if (M.depthTexture && !w.__autoAllocateDepthBuffer) {
                if (B) throw new Error("target.depthTexture not supported in Cube render targets");
                let q = M.texture.mipmaps;
                q && q.length > 0 ? Ct(w.__webglFramebuffer[0], M) : Ct(w.__webglFramebuffer, M)
            } else if (B) {
                w.__webglDepthbuffer = [];
                for (let q = 0; q < 6; q++)
                    if (e.bindFramebuffer(i.FRAMEBUFFER, w.__webglFramebuffer[q]), w.__webglDepthbuffer[q] === void 0) w.__webglDepthbuffer[q] = i.createRenderbuffer(), vt(w.__webglDepthbuffer[q], M, !1);
                    else {
                        let K = M.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
                            G = w.__webglDepthbuffer[q];
                        i.bindRenderbuffer(i.RENDERBUFFER, G), i.framebufferRenderbuffer(i.FRAMEBUFFER, K, i.RENDERBUFFER, G)
                    }
            } else {
                let q = M.texture.mipmaps;
                if (q && q.length > 0 ? e.bindFramebuffer(i.FRAMEBUFFER, w.__webglFramebuffer[0]) : e.bindFramebuffer(i.FRAMEBUFFER, w.__webglFramebuffer), w.__webglDepthbuffer === void 0) w.__webglDepthbuffer = i.createRenderbuffer(), vt(w.__webglDepthbuffer, M, !1);
                else {
                    let K = M.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
                        G = w.__webglDepthbuffer;
                    i.bindRenderbuffer(i.RENDERBUFFER, G), i.framebufferRenderbuffer(i.FRAMEBUFFER, K, i.RENDERBUFFER, G)
                }
            }
            e.bindFramebuffer(i.FRAMEBUFFER, null)
        }

        function nt(M, w, B) {
            let q = n.get(M);
            w !== void 0 && Et(q.__webglFramebuffer, M, M.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), B !== void 0 && Yt(M)
        }

        function R(M) {
            let w = M.texture,
                B = n.get(M),
                q = n.get(w);
            M.addEventListener("dispose", L);
            let K = M.textures,
                G = M.isWebGLCubeRenderTarget === !0,
                Vt = K.length > 1;
            if (Vt || (q.__webglTexture === void 0 && (q.__webglTexture = i.createTexture()), q.__version = w.version, s.memory.textures++), G) {
                B.__webglFramebuffer = [];
                for (let ft = 0; ft < 6; ft++)
                    if (w.mipmaps && w.mipmaps.length > 0) {
                        B.__webglFramebuffer[ft] = [];
                        for (let Lt = 0; Lt < w.mipmaps.length; Lt++) B.__webglFramebuffer[ft][Lt] = i.createFramebuffer()
                    } else B.__webglFramebuffer[ft] = i.createFramebuffer()
            } else {
                if (w.mipmaps && w.mipmaps.length > 0) {
                    B.__webglFramebuffer = [];
                    for (let ft = 0; ft < w.mipmaps.length; ft++) B.__webglFramebuffer[ft] = i.createFramebuffer()
                } else B.__webglFramebuffer = i.createFramebuffer();
                if (Vt)
                    for (let ft = 0, Lt = K.length; ft < Lt; ft++) {
                        let St = n.get(K[ft]);
                        St.__webglTexture === void 0 && (St.__webglTexture = i.createTexture(), s.memory.textures++)
                    }
                if (M.samples > 0 && dt(M) === !1) {
                    B.__webglMultisampledFramebuffer = i.createFramebuffer(), B.__webglColorRenderbuffer = [], e.bindFramebuffer(i.FRAMEBUFFER, B.__webglMultisampledFramebuffer);
                    for (let ft = 0; ft < K.length; ft++) {
                        let Lt = K[ft];
                        B.__webglColorRenderbuffer[ft] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, B.__webglColorRenderbuffer[ft]);
                        let St = r.convert(Lt.format, Lt.colorSpace),
                            rt = r.convert(Lt.type),
                            wt = E(Lt.internalFormat, St, rt, Lt.colorSpace, M.isXRRenderTarget === !0),
                            Ht = zt(M);
                        i.renderbufferStorageMultisample(i.RENDERBUFFER, Ht, wt, M.width, M.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + ft, i.RENDERBUFFER, B.__webglColorRenderbuffer[ft])
                    }
                    i.bindRenderbuffer(i.RENDERBUFFER, null), M.depthBuffer && (B.__webglDepthRenderbuffer = i.createRenderbuffer(), vt(B.__webglDepthRenderbuffer, M, !0)), e.bindFramebuffer(i.FRAMEBUFFER, null)
                }
            }
            if (G) {
                e.bindTexture(i.TEXTURE_CUBE_MAP, q.__webglTexture), Gt(i.TEXTURE_CUBE_MAP, w);
                for (let ft = 0; ft < 6; ft++)
                    if (w.mipmaps && w.mipmaps.length > 0)
                        for (let Lt = 0; Lt < w.mipmaps.length; Lt++) Et(B.__webglFramebuffer[ft][Lt], M, w, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + ft, Lt);
                    else Et(B.__webglFramebuffer[ft], M, w, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + ft, 0);
                d(w) && m(i.TEXTURE_CUBE_MAP), e.unbindTexture()
            } else if (Vt) {
                for (let ft = 0, Lt = K.length; ft < Lt; ft++) {
                    let St = K[ft],
                        rt = n.get(St),
                        wt = i.TEXTURE_2D;
                    (M.isWebGL3DRenderTarget || M.isWebGLArrayRenderTarget) && (wt = M.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), e.bindTexture(wt, rt.__webglTexture), Gt(wt, St), Et(B.__webglFramebuffer, M, St, i.COLOR_ATTACHMENT0 + ft, wt, 0), d(St) && m(wt)
                }
                e.unbindTexture()
            } else {
                let ft = i.TEXTURE_2D;
                if ((M.isWebGL3DRenderTarget || M.isWebGLArrayRenderTarget) && (ft = M.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), e.bindTexture(ft, q.__webglTexture), Gt(ft, w), w.mipmaps && w.mipmaps.length > 0)
                    for (let Lt = 0; Lt < w.mipmaps.length; Lt++) Et(B.__webglFramebuffer[Lt], M, w, i.COLOR_ATTACHMENT0, ft, Lt);
                else Et(B.__webglFramebuffer, M, w, i.COLOR_ATTACHMENT0, ft, 0);
                d(w) && m(ft), e.unbindTexture()
            }
            M.depthBuffer && Yt(M)
        }

        function lt(M) {
            let w = M.textures;
            for (let B = 0, q = w.length; B < q; B++) {
                let K = w[B];
                if (d(K)) {
                    let G = x(M),
                        Vt = n.get(K).__webglTexture;
                    e.bindTexture(G, Vt), m(G), e.unbindTexture()
                }
            }
        }
        let it = [],
            ut = [];

        function ht(M) {
            if (M.samples > 0) {
                if (dt(M) === !1) {
                    let w = M.textures,
                        B = M.width,
                        q = M.height,
                        K = i.COLOR_BUFFER_BIT,
                        G = M.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
                        Vt = n.get(M),
                        ft = w.length > 1;
                    if (ft)
                        for (let St = 0; St < w.length; St++) e.bindFramebuffer(i.FRAMEBUFFER, Vt.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + St, i.RENDERBUFFER, null), e.bindFramebuffer(i.FRAMEBUFFER, Vt.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + St, i.TEXTURE_2D, null, 0);
                    e.bindFramebuffer(i.READ_FRAMEBUFFER, Vt.__webglMultisampledFramebuffer);
                    let Lt = M.texture.mipmaps;
                    Lt && Lt.length > 0 ? e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Vt.__webglFramebuffer[0]) : e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Vt.__webglFramebuffer);
                    for (let St = 0; St < w.length; St++) {
                        if (M.resolveDepthBuffer && (M.depthBuffer && (K |= i.DEPTH_BUFFER_BIT), M.stencilBuffer && M.resolveStencilBuffer && (K |= i.STENCIL_BUFFER_BIT)), ft) {
                            i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, Vt.__webglColorRenderbuffer[St]);
                            let rt = n.get(w[St]).__webglTexture;
                            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, rt, 0)
                        }
                        i.blitFramebuffer(0, 0, B, q, 0, 0, B, q, K, i.NEAREST), p === !0 && (it.length = 0, ut.length = 0, it.push(i.COLOR_ATTACHMENT0 + St), M.depthBuffer && M.resolveDepthBuffer === !1 && (it.push(G), ut.push(G), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, ut)), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, it))
                    }
                    if (e.bindFramebuffer(i.READ_FRAMEBUFFER, null), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), ft)
                        for (let St = 0; St < w.length; St++) {
                            e.bindFramebuffer(i.FRAMEBUFFER, Vt.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + St, i.RENDERBUFFER, Vt.__webglColorRenderbuffer[St]);
                            let rt = n.get(w[St]).__webglTexture;
                            e.bindFramebuffer(i.FRAMEBUFFER, Vt.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + St, i.TEXTURE_2D, rt, 0)
                        }
                    e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Vt.__webglMultisampledFramebuffer)
                } else if (M.depthBuffer && M.resolveDepthBuffer === !1 && p) {
                    let w = M.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
                    i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [w])
                }
            }
        }

        function zt(M) {
            return Math.min(o.maxSamples, M.samples)
        }

        function dt(M) {
            let w = n.get(M);
            return M.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && w.__useRenderToTexture !== !1
        }

        function It(M) {
            let w = s.render.frame;
            u.get(M) !== w && (u.set(M, w), M.update())
        }

        function de(M, w) {
            let B = M.colorSpace,
                q = M.format,
                K = M.type;
            return M.isCompressedTexture === !0 || M.isVideoTexture === !0 || B !== Ge && B !== Ii && (jt.getTransfer(B) === fe ? (q !== Tn || K !== Wn) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", B)), w
        }

        function De(M) {
            return typeof HTMLImageElement < "u" && M instanceof HTMLImageElement ? (f.width = M.naturalWidth || M.width, f.height = M.naturalHeight || M.height) : typeof VideoFrame < "u" && M instanceof VideoFrame ? (f.width = M.displayWidth, f.height = M.displayHeight) : (f.width = M.width, f.height = M.height), f
        }
        this.allocateTextureUnit = H, this.resetTextureUnits = O, this.setTexture2D = Q, this.setTexture2DArray = Z, this.setTexture3D = pt, this.setTextureCube = $, this.rebindTextures = nt, this.setupRenderTarget = R, this.updateRenderTargetMipmap = lt, this.updateMultisampleRenderTarget = ht, this.setupDepthRenderbuffer = Yt, this.setupFrameBufferTexture = Et, this.useMultisampledRTT = dt
    }

    function k4(i, t) {
        function e(n, o = Ii) {
            let r, s = jt.getTransfer(o);
            if (n === Wn) return i.UNSIGNED_BYTE;
            if (n === kp) return i.UNSIGNED_SHORT_4_4_4_4;
            if (n === Hp) return i.UNSIGNED_SHORT_5_5_5_1;
            if (n === Ku) return i.UNSIGNED_INT_5_9_9_9_REV;
            if (n === tl) return i.UNSIGNED_INT_10F_11F_11F_REV;
            if (n === ju) return i.BYTE;
            if (n === Ju) return i.SHORT;
            if (n === Or) return i.UNSIGNED_SHORT;
            if (n === Bp) return i.INT;
            if (n === Ji) return i.UNSIGNED_INT;
            if (n === Dn) return i.FLOAT;
            if (n === hn) return i.HALF_FLOAT;
            if (n === el) return i.ALPHA;
            if (n === nl) return i.RGB;
            if (n === Tn) return i.RGBA;
            if (n === br) return i.DEPTH_COMPONENT;
            if (n === Br) return i.DEPTH_STENCIL;
            if (n === Fp) return i.RED;
            if (n === zp) return i.RED_INTEGER;
            if (n === il) return i.RG;
            if (n === $p) return i.RG_INTEGER;
            if (n === Wp) return i.RGBA_INTEGER;
            if (n === Ks || n === ta || n === ea || n === na)
                if (s === fe)
                    if (r = t.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
                        if (n === Ks) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
                        if (n === ta) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
                        if (n === ea) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
                        if (n === na) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT
                    } else return null;
            else if (r = t.get("WEBGL_compressed_texture_s3tc"), r !== null) {
                if (n === Ks) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
                if (n === ta) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
                if (n === ea) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
                if (n === na) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT
            } else return null;
            if (n === Gp || n === Zp || n === qp || n === Qp)
                if (r = t.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
                    if (n === Gp) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
                    if (n === Zp) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
                    if (n === qp) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
                    if (n === Qp) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG
                } else return null;
            if (n === Xp || n === Yp || n === jp)
                if (r = t.get("WEBGL_compressed_texture_etc"), r !== null) {
                    if (n === Xp || n === Yp) return s === fe ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
                    if (n === jp) return s === fe ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC
                } else return null;
            if (n === Jp || n === Kp || n === tf || n === ef || n === nf || n === of || n === rf || n === sf || n === af || n === pf || n === ff || n === uf || n === lf || n === cf)
                if (r = t.get("WEBGL_compressed_texture_astc"), r !== null) {
                    if (n === Jp) return s === fe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
                    if (n === Kp) return s === fe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
                    if (n === tf) return s === fe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
                    if (n === ef) return s === fe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
                    if (n === nf) return s === fe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
                    if (n === of) return s === fe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
                    if (n === rf) return s === fe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
                    if (n === sf) return s === fe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
                    if (n === af) return s === fe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
                    if (n === pf) return s === fe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
                    if (n === ff) return s === fe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
                    if (n === uf) return s === fe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
                    if (n === lf) return s === fe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
                    if (n === cf) return s === fe ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR
                } else return null;
            if (n === hf || n === mf || n === df)
                if (r = t.get("EXT_texture_compression_bptc"), r !== null) {
                    if (n === hf) return s === fe ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
                    if (n === mf) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
                    if (n === df) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT
                } else return null;
            if (n === yf || n === gf || n === bf || n === wf)
                if (r = t.get("EXT_texture_compression_rgtc"), r !== null) {
                    if (n === yf) return r.COMPRESSED_RED_RGTC1_EXT;
                    if (n === gf) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
                    if (n === bf) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
                    if (n === wf) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT
                } else return null;
            return n === Pr ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null
        }
        return {
            convert: e
        }
    }
    var H4 = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`,
        F4 = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,
        Ll = class {
            constructor() {
                this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0
            }
            init(t, e) {
                if (this.texture === null) {
                    let n = new Ms(t.texture);
                    (t.depthNear !== e.depthNear || t.depthFar !== e.depthFar) && (this.depthNear = t.depthNear, this.depthFar = t.depthFar), this.texture = n
                }
            }
            getMesh(t) {
                if (this.texture !== null && this.mesh === null) {
                    let e = t.cameras[0].viewport,
                        n = new we({
                            vertexShader: H4,
                            fragmentShader: F4,
                            uniforms: {
                                depthColor: {
                                    value: this.texture
                                },
                                depthWidth: {
                                    value: e.z
                                },
                                depthHeight: {
                                    value: e.w
                                }
                            }
                        });
                    this.mesh = new $t(new ni(20, 20), n)
                }
                return this.mesh
            }
            reset() {
                this.texture = null, this.mesh = null
            }
            getDepthTexture() {
                return this.texture
            }
        },
        Sl = class extends Kn {
            constructor(t, e) {
                super();
                let n = this,
                    o = null,
                    r = 1,
                    s = null,
                    a = "local-floor",
                    p = 1,
                    f = null,
                    u = null,
                    l = null,
                    c = null,
                    h = null,
                    y = null,
                    g = typeof XRWebGLBinding < "u",
                    d = new Ll,
                    m = {},
                    x = e.getContextAttributes(),
                    E = null,
                    b = null,
                    S = [],
                    v = [],
                    L = new at,
                    I = null,
                    C = new Ve;
                C.viewport = new se;
                let _ = new Ve;
                _.viewport = new se;
                let V = [C, _],
                    O = new bp,
                    H = null,
                    W = null;
                this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(X) {
                    let j = S[X];
                    return j === void 0 && (j = new Tr, S[X] = j), j.getTargetRaySpace()
                }, this.getControllerGrip = function(X) {
                    let j = S[X];
                    return j === void 0 && (j = new Tr, S[X] = j), j.getGripSpace()
                }, this.getHand = function(X) {
                    let j = S[X];
                    return j === void 0 && (j = new Tr, S[X] = j), j.getHandSpace()
                };

                function Q(X) {
                    let j = v.indexOf(X.inputSource);
                    if (j === -1) return;
                    let Et = S[j];
                    Et !== void 0 && (Et.update(X.inputSource, X.frame, f || s), Et.dispatchEvent({
                        type: X.type,
                        data: X.inputSource
                    }))
                }

                function Z() {
                    o.removeEventListener("select", Q), o.removeEventListener("selectstart", Q), o.removeEventListener("selectend", Q), o.removeEventListener("squeeze", Q), o.removeEventListener("squeezestart", Q), o.removeEventListener("squeezeend", Q), o.removeEventListener("end", Z), o.removeEventListener("inputsourceschange", pt);
                    for (let X = 0; X < S.length; X++) {
                        let j = v[X];
                        j !== null && (v[X] = null, S[X].disconnect(j))
                    }
                    H = null, W = null, d.reset();
                    for (let X in m) delete m[X];
                    t.setRenderTarget(E), h = null, c = null, l = null, o = null, b = null, ie.stop(), n.isPresenting = !1, t.setPixelRatio(I), t.setSize(L.width, L.height, !1), n.dispatchEvent({
                        type: "sessionend"
                    })
                }
                this.setFramebufferScaleFactor = function(X) {
                    r = X, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")
                }, this.setReferenceSpaceType = function(X) {
                    a = X, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")
                }, this.getReferenceSpace = function() {
                    return f || s
                }, this.setReferenceSpace = function(X) {
                    f = X
                }, this.getBaseLayer = function() {
                    return c !== null ? c : h
                }, this.getBinding = function() {
                    return l === null && g && (l = new XRWebGLBinding(o, e)), l
                }, this.getFrame = function() {
                    return y
                }, this.getSession = function() {
                    return o
                }, this.setSession = async function(X) {
                    if (o = X, o !== null) {
                        if (E = t.getRenderTarget(), o.addEventListener("select", Q), o.addEventListener("selectstart", Q), o.addEventListener("selectend", Q), o.addEventListener("squeeze", Q), o.addEventListener("squeezestart", Q), o.addEventListener("squeezeend", Q), o.addEventListener("end", Z), o.addEventListener("inputsourceschange", pt), x.xrCompatible !== !0 && await e.makeXRCompatible(), I = t.getPixelRatio(), t.getSize(L), g && "createProjectionLayer" in XRWebGLBinding.prototype) {
                            let Et = null,
                                vt = null,
                                Ct = null;
                            x.depth && (Ct = x.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, Et = x.stencil ? Br : br, vt = x.stencil ? Pr : Ji);
                            let Yt = {
                                colorFormat: e.RGBA8,
                                depthFormat: Ct,
                                scaleFactor: r
                            };
                            l = this.getBinding(), c = l.createProjectionLayer(Yt), o.updateRenderState({
                                layers: [c]
                            }), t.setPixelRatio(1), t.setSize(c.textureWidth, c.textureHeight, !1), b = new Fe(c.textureWidth, c.textureHeight, {
                                format: Tn,
                                type: Wn,
                                depthTexture: new Ss(c.textureWidth, c.textureHeight, vt, void 0, void 0, void 0, void 0, void 0, void 0, Et),
                                stencilBuffer: x.stencil,
                                colorSpace: t.outputColorSpace,
                                samples: x.antialias ? 4 : 0,
                                resolveDepthBuffer: c.ignoreDepthValues === !1,
                                resolveStencilBuffer: c.ignoreDepthValues === !1
                            })
                        } else {
                            let Et = {
                                antialias: x.antialias,
                                alpha: !0,
                                depth: x.depth,
                                stencil: x.stencil,
                                framebufferScaleFactor: r
                            };
                            h = new XRWebGLLayer(o, e, Et), o.updateRenderState({
                                baseLayer: h
                            }), t.setPixelRatio(1), t.setSize(h.framebufferWidth, h.framebufferHeight, !1), b = new Fe(h.framebufferWidth, h.framebufferHeight, {
                                format: Tn,
                                type: Wn,
                                colorSpace: t.outputColorSpace,
                                stencilBuffer: x.stencil,
                                resolveDepthBuffer: h.ignoreDepthValues === !1,
                                resolveStencilBuffer: h.ignoreDepthValues === !1
                            })
                        }
                        b.isXRRenderTarget = !0, this.setFoveation(p), f = null, s = await o.requestReferenceSpace(a), ie.setContext(o), ie.start(), n.isPresenting = !0, n.dispatchEvent({
                            type: "sessionstart"
                        })
                    }
                }, this.getEnvironmentBlendMode = function() {
                    if (o !== null) return o.environmentBlendMode
                }, this.getDepthTexture = function() {
                    return d.getDepthTexture()
                };

                function pt(X) {
                    for (let j = 0; j < X.removed.length; j++) {
                        let Et = X.removed[j],
                            vt = v.indexOf(Et);
                        vt >= 0 && (v[vt] = null, S[vt].disconnect(Et))
                    }
                    for (let j = 0; j < X.added.length; j++) {
                        let Et = X.added[j],
                            vt = v.indexOf(Et);
                        if (vt === -1) {
                            for (let Yt = 0; Yt < S.length; Yt++)
                                if (Yt >= v.length) {
                                    v.push(Et), vt = Yt;
                                    break
                                } else if (v[Yt] === null) {
                                v[Yt] = Et, vt = Yt;
                                break
                            }
                            if (vt === -1) break
                        }
                        let Ct = S[vt];
                        Ct && Ct.connect(Et)
                    }
                }
                let $ = new D,
                    tt = new D;

                function J(X, j, Et) {
                    $.setFromMatrixPosition(j.matrixWorld), tt.setFromMatrixPosition(Et.matrixWorld);
                    let vt = $.distanceTo(tt),
                        Ct = j.projectionMatrix.elements,
                        Yt = Et.projectionMatrix.elements,
                        nt = Ct[14] / (Ct[10] - 1),
                        R = Ct[14] / (Ct[10] + 1),
                        lt = (Ct[9] + 1) / Ct[5],
                        it = (Ct[9] - 1) / Ct[5],
                        ut = (Ct[8] - 1) / Ct[0],
                        ht = (Yt[8] + 1) / Yt[0],
                        zt = nt * ut,
                        dt = nt * ht,
                        It = vt / (-ut + ht),
                        de = It * -ut;
                    if (j.matrixWorld.decompose(X.position, X.quaternion, X.scale), X.translateX(de), X.translateZ(It), X.matrixWorld.compose(X.position, X.quaternion, X.scale), X.matrixWorldInverse.copy(X.matrixWorld).invert(), Ct[10] === -1) X.projectionMatrix.copy(j.projectionMatrix), X.projectionMatrixInverse.copy(j.projectionMatrixInverse);
                    else {
                        let De = nt + It,
                            M = R + It,
                            w = zt - de,
                            B = dt + (vt - de),
                            q = lt * R / M * De,
                            K = it * R / M * De;
                        X.projectionMatrix.makePerspective(w, B, q, K, De, M), X.projectionMatrixInverse.copy(X.projectionMatrix).invert()
                    }
                }

                function Rt(X, j) {
                    j === null ? X.matrixWorld.copy(X.matrix) : X.matrixWorld.multiplyMatrices(j.matrixWorld, X.matrix), X.matrixWorldInverse.copy(X.matrixWorld).invert()
                }
                this.updateCamera = function(X) {
                    if (o === null) return;
                    let j = X.near,
                        Et = X.far;
                    d.texture !== null && (d.depthNear > 0 && (j = d.depthNear), d.depthFar > 0 && (Et = d.depthFar)), O.near = _.near = C.near = j, O.far = _.far = C.far = Et, (H !== O.near || W !== O.far) && (o.updateRenderState({
                        depthNear: O.near,
                        depthFar: O.far
                    }), H = O.near, W = O.far), O.layers.mask = X.layers.mask | 6, C.layers.mask = O.layers.mask & 3, _.layers.mask = O.layers.mask & 5;
                    let vt = X.parent,
                        Ct = O.cameras;
                    Rt(O, vt);
                    for (let Yt = 0; Yt < Ct.length; Yt++) Rt(Ct[Yt], vt);
                    Ct.length === 2 ? J(O, C, _) : O.projectionMatrix.copy(C.projectionMatrix), Gt(X, O, vt)
                };

                function Gt(X, j, Et) {
                    Et === null ? X.matrix.copy(j.matrixWorld) : (X.matrix.copy(Et.matrixWorld), X.matrix.invert(), X.matrix.multiply(j.matrixWorld)), X.matrix.decompose(X.position, X.quaternion, X.scale), X.updateMatrixWorld(!0), X.projectionMatrix.copy(j.projectionMatrix), X.projectionMatrixInverse.copy(j.projectionMatrixInverse), X.isPerspectiveCamera && (X.fov = Co * 2 * Math.atan(1 / X.projectionMatrix.elements[5]), X.zoom = 1)
                }
                this.getCamera = function() {
                    return O
                }, this.getFoveation = function() {
                    if (!(c === null && h === null)) return p
                }, this.setFoveation = function(X) {
                    p = X, c !== null && (c.fixedFoveation = X), h !== null && h.fixedFoveation !== void 0 && (h.fixedFoveation = X)
                }, this.hasDepthSensing = function() {
                    return d.texture !== null
                }, this.getDepthSensingMesh = function() {
                    return d.getMesh(O)
                }, this.getCameraTexture = function(X) {
                    return m[X]
                };
                let pe = null;

                function me(X, j) {
                    if (u = j.getViewerPose(f || s), y = j, u !== null) {
                        let Et = u.views;
                        h !== null && (t.setRenderTargetFramebuffer(b, h.framebuffer), t.setRenderTarget(b));
                        let vt = !1;
                        Et.length !== O.cameras.length && (O.cameras.length = 0, vt = !0);
                        for (let R = 0; R < Et.length; R++) {
                            let lt = Et[R],
                                it = null;
                            if (h !== null) it = h.getViewport(lt);
                            else {
                                let ht = l.getViewSubImage(c, lt);
                                it = ht.viewport, R === 0 && (t.setRenderTargetTextures(b, ht.colorTexture, ht.depthStencilTexture), t.setRenderTarget(b))
                            }
                            let ut = V[R];
                            ut === void 0 && (ut = new Ve, ut.layers.enable(R), ut.viewport = new se, V[R] = ut), ut.matrix.fromArray(lt.transform.matrix), ut.matrix.decompose(ut.position, ut.quaternion, ut.scale), ut.projectionMatrix.fromArray(lt.projectionMatrix), ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(), ut.viewport.set(it.x, it.y, it.width, it.height), R === 0 && (O.matrix.copy(ut.matrix), O.matrix.decompose(O.position, O.quaternion, O.scale)), vt === !0 && O.cameras.push(ut)
                        }
                        let Ct = o.enabledFeatures;
                        if (Ct && Ct.includes("depth-sensing") && o.depthUsage == "gpu-optimized" && g) {
                            l = n.getBinding();
                            let R = l.getDepthInformation(Et[0]);
                            R && R.isValid && R.texture && d.init(R, o.renderState)
                        }
                        if (Ct && Ct.includes("camera-access") && g) {
                            t.state.unbindTexture(), l = n.getBinding();
                            for (let R = 0; R < Et.length; R++) {
                                let lt = Et[R].camera;
                                if (lt) {
                                    let it = m[lt];
                                    it || (it = new Ms, m[lt] = it);
                                    let ut = l.getCameraImage(lt);
                                    it.sourceTexture = ut
                                }
                            }
                        }
                    }
                    for (let Et = 0; Et < S.length; Et++) {
                        let vt = v[Et],
                            Ct = S[Et];
                        vt !== null && Ct !== void 0 && Ct.update(vt, j, f || s)
                    }
                    pe && pe(X, j), j.detectedPlanes && n.dispatchEvent({
                        type: "planesdetected",
                        data: j
                    }), y = null
                }
                let ie = new k2;
                ie.setAnimationLoop(me), this.setAnimationLoop = function(X) {
                    pe = X
                }, this.dispose = function() {}
            }
        },
        Ho = new Je,
        z4 = new kt;

    function $4(i, t) {
        function e(d, m) {
            d.matrixAutoUpdate === !0 && d.updateMatrix(), m.value.copy(d.matrix)
        }

        function n(d, m) {
            m.color.getRGB(d.fogColor.value, ll(i)), m.isFog ? (d.fogNear.value = m.near, d.fogFar.value = m.far) : m.isFogExp2 && (d.fogDensity.value = m.density)
        }

        function o(d, m, x, E, b) {
            m.isMeshBasicMaterial || m.isMeshLambertMaterial ? r(d, m) : m.isMeshToonMaterial ? (r(d, m), l(d, m)) : m.isMeshPhongMaterial ? (r(d, m), u(d, m)) : m.isMeshStandardMaterial ? (r(d, m), c(d, m), m.isMeshPhysicalMaterial && h(d, m, b)) : m.isMeshMatcapMaterial ? (r(d, m), y(d, m)) : m.isMeshDepthMaterial ? r(d, m) : m.isMeshDistanceMaterial ? (r(d, m), g(d, m)) : m.isMeshNormalMaterial ? r(d, m) : m.isLineBasicMaterial ? (s(d, m), m.isLineDashedMaterial && a(d, m)) : m.isPointsMaterial ? p(d, m, x, E) : m.isSpriteMaterial ? f(d, m) : m.isShadowMaterial ? (d.color.value.copy(m.color), d.opacity.value = m.opacity) : m.isShaderMaterial && (m.uniformsNeedUpdate = !1)
        }

        function r(d, m) {
            d.opacity.value = m.opacity, m.color && d.diffuse.value.copy(m.color), m.emissive && d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity), m.map && (d.map.value = m.map, e(m.map, d.mapTransform)), m.alphaMap && (d.alphaMap.value = m.alphaMap, e(m.alphaMap, d.alphaMapTransform)), m.bumpMap && (d.bumpMap.value = m.bumpMap, e(m.bumpMap, d.bumpMapTransform), d.bumpScale.value = m.bumpScale, m.side === on && (d.bumpScale.value *= -1)), m.normalMap && (d.normalMap.value = m.normalMap, e(m.normalMap, d.normalMapTransform), d.normalScale.value.copy(m.normalScale), m.side === on && d.normalScale.value.negate()), m.displacementMap && (d.displacementMap.value = m.displacementMap, e(m.displacementMap, d.displacementMapTransform), d.displacementScale.value = m.displacementScale, d.displacementBias.value = m.displacementBias), m.emissiveMap && (d.emissiveMap.value = m.emissiveMap, e(m.emissiveMap, d.emissiveMapTransform)), m.specularMap && (d.specularMap.value = m.specularMap, e(m.specularMap, d.specularMapTransform)), m.alphaTest > 0 && (d.alphaTest.value = m.alphaTest);
            let x = t.get(m),
                E = x.envMap,
                b = x.envMapRotation;
            E && (d.envMap.value = E, Ho.copy(b), Ho.x *= -1, Ho.y *= -1, Ho.z *= -1, E.isCubeTexture && E.isRenderTargetTexture === !1 && (Ho.y *= -1, Ho.z *= -1), d.envMapRotation.value.setFromMatrix4(z4.makeRotationFromEuler(Ho)), d.flipEnvMap.value = E.isCubeTexture && E.isRenderTargetTexture === !1 ? -1 : 1, d.reflectivity.value = m.reflectivity, d.ior.value = m.ior, d.refractionRatio.value = m.refractionRatio), m.lightMap && (d.lightMap.value = m.lightMap, d.lightMapIntensity.value = m.lightMapIntensity, e(m.lightMap, d.lightMapTransform)), m.aoMap && (d.aoMap.value = m.aoMap, d.aoMapIntensity.value = m.aoMapIntensity, e(m.aoMap, d.aoMapTransform))
        }

        function s(d, m) {
            d.diffuse.value.copy(m.color), d.opacity.value = m.opacity, m.map && (d.map.value = m.map, e(m.map, d.mapTransform))
        }

        function a(d, m) {
            d.dashSize.value = m.dashSize, d.totalSize.value = m.dashSize + m.gapSize, d.scale.value = m.scale
        }

        function p(d, m, x, E) {
            d.diffuse.value.copy(m.color), d.opacity.value = m.opacity, d.size.value = m.size * x, d.scale.value = E * .5, m.map && (d.map.value = m.map, e(m.map, d.uvTransform)), m.alphaMap && (d.alphaMap.value = m.alphaMap, e(m.alphaMap, d.alphaMapTransform)), m.alphaTest > 0 && (d.alphaTest.value = m.alphaTest)
        }

        function f(d, m) {
            d.diffuse.value.copy(m.color), d.opacity.value = m.opacity, d.rotation.value = m.rotation, m.map && (d.map.value = m.map, e(m.map, d.mapTransform)), m.alphaMap && (d.alphaMap.value = m.alphaMap, e(m.alphaMap, d.alphaMapTransform)), m.alphaTest > 0 && (d.alphaTest.value = m.alphaTest)
        }

        function u(d, m) {
            d.specular.value.copy(m.specular), d.shininess.value = Math.max(m.shininess, 1e-4)
        }

        function l(d, m) {
            m.gradientMap && (d.gradientMap.value = m.gradientMap)
        }

        function c(d, m) {
            d.metalness.value = m.metalness, m.metalnessMap && (d.metalnessMap.value = m.metalnessMap, e(m.metalnessMap, d.metalnessMapTransform)), d.roughness.value = m.roughness, m.roughnessMap && (d.roughnessMap.value = m.roughnessMap, e(m.roughnessMap, d.roughnessMapTransform)), m.envMap && (d.envMapIntensity.value = m.envMapIntensity)
        }

        function h(d, m, x) {
            d.ior.value = m.ior, m.sheen > 0 && (d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen), d.sheenRoughness.value = m.sheenRoughness, m.sheenColorMap && (d.sheenColorMap.value = m.sheenColorMap, e(m.sheenColorMap, d.sheenColorMapTransform)), m.sheenRoughnessMap && (d.sheenRoughnessMap.value = m.sheenRoughnessMap, e(m.sheenRoughnessMap, d.sheenRoughnessMapTransform))), m.clearcoat > 0 && (d.clearcoat.value = m.clearcoat, d.clearcoatRoughness.value = m.clearcoatRoughness, m.clearcoatMap && (d.clearcoatMap.value = m.clearcoatMap, e(m.clearcoatMap, d.clearcoatMapTransform)), m.clearcoatRoughnessMap && (d.clearcoatRoughnessMap.value = m.clearcoatRoughnessMap, e(m.clearcoatRoughnessMap, d.clearcoatRoughnessMapTransform)), m.clearcoatNormalMap && (d.clearcoatNormalMap.value = m.clearcoatNormalMap, e(m.clearcoatNormalMap, d.clearcoatNormalMapTransform), d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale), m.side === on && d.clearcoatNormalScale.value.negate())), m.dispersion > 0 && (d.dispersion.value = m.dispersion), m.iridescence > 0 && (d.iridescence.value = m.iridescence, d.iridescenceIOR.value = m.iridescenceIOR, d.iridescenceThicknessMinimum.value = m.iridescenceThicknessRange[0], d.iridescenceThicknessMaximum.value = m.iridescenceThicknessRange[1], m.iridescenceMap && (d.iridescenceMap.value = m.iridescenceMap, e(m.iridescenceMap, d.iridescenceMapTransform)), m.iridescenceThicknessMap && (d.iridescenceThicknessMap.value = m.iridescenceThicknessMap, e(m.iridescenceThicknessMap, d.iridescenceThicknessMapTransform))), m.transmission > 0 && (d.transmission.value = m.transmission, d.transmissionSamplerMap.value = x.texture, d.transmissionSamplerSize.value.set(x.width, x.height), m.transmissionMap && (d.transmissionMap.value = m.transmissionMap, e(m.transmissionMap, d.transmissionMapTransform)), d.thickness.value = m.thickness, m.thicknessMap && (d.thicknessMap.value = m.thicknessMap, e(m.thicknessMap, d.thicknessMapTransform)), d.attenuationDistance.value = m.attenuationDistance, d.attenuationColor.value.copy(m.attenuationColor)), m.anisotropy > 0 && (d.anisotropyVector.value.set(m.anisotropy * Math.cos(m.anisotropyRotation), m.anisotropy * Math.sin(m.anisotropyRotation)), m.anisotropyMap && (d.anisotropyMap.value = m.anisotropyMap, e(m.anisotropyMap, d.anisotropyMapTransform))), d.specularIntensity.value = m.specularIntensity, d.specularColor.value.copy(m.specularColor), m.specularColorMap && (d.specularColorMap.value = m.specularColorMap, e(m.specularColorMap, d.specularColorMapTransform)), m.specularIntensityMap && (d.specularIntensityMap.value = m.specularIntensityMap, e(m.specularIntensityMap, d.specularIntensityMapTransform))
        }

        function y(d, m) {
            m.matcap && (d.matcap.value = m.matcap)
        }

        function g(d, m) {
            let x = t.get(m).light;
            d.referencePosition.value.setFromMatrixPosition(x.matrixWorld), d.nearDistance.value = x.shadow.camera.near, d.farDistance.value = x.shadow.camera.far
        }
        return {
            refreshFogUniforms: n,
            refreshMaterialUniforms: o
        }
    }

    function W4(i, t, e, n) {
        let o = {},
            r = {},
            s = [],
            a = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);

        function p(x, E) {
            let b = E.program;
            n.uniformBlockBinding(x, b)
        }

        function f(x, E) {
            let b = o[x.id];
            b === void 0 && (y(x), b = u(x), o[x.id] = b, x.addEventListener("dispose", d));
            let S = E.program;
            n.updateUBOMapping(x, S);
            let v = t.render.frame;
            r[x.id] !== v && (c(x), r[x.id] = v)
        }

        function u(x) {
            let E = l();
            x.__bindingPointIndex = E;
            let b = i.createBuffer(),
                S = x.__size,
                v = x.usage;
            return i.bindBuffer(i.UNIFORM_BUFFER, b), i.bufferData(i.UNIFORM_BUFFER, S, v), i.bindBuffer(i.UNIFORM_BUFFER, null), i.bindBufferBase(i.UNIFORM_BUFFER, E, b), b
        }

        function l() {
            for (let x = 0; x < a; x++)
                if (s.indexOf(x) === -1) return s.push(x), x;
            return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0
        }

        function c(x) {
            let E = o[x.id],
                b = x.uniforms,
                S = x.__cache;
            i.bindBuffer(i.UNIFORM_BUFFER, E);
            for (let v = 0, L = b.length; v < L; v++) {
                let I = Array.isArray(b[v]) ? b[v] : [b[v]];
                for (let C = 0, _ = I.length; C < _; C++) {
                    let V = I[C];
                    if (h(V, v, C, S) === !0) {
                        let O = V.__offset,
                            H = Array.isArray(V.value) ? V.value : [V.value],
                            W = 0;
                        for (let Q = 0; Q < H.length; Q++) {
                            let Z = H[Q],
                                pt = g(Z);
                            typeof Z == "number" || typeof Z == "boolean" ? (V.__data[0] = Z, i.bufferSubData(i.UNIFORM_BUFFER, O + W, V.__data)) : Z.isMatrix3 ? (V.__data[0] = Z.elements[0], V.__data[1] = Z.elements[1], V.__data[2] = Z.elements[2], V.__data[3] = 0, V.__data[4] = Z.elements[3], V.__data[5] = Z.elements[4], V.__data[6] = Z.elements[5], V.__data[7] = 0, V.__data[8] = Z.elements[6], V.__data[9] = Z.elements[7], V.__data[10] = Z.elements[8], V.__data[11] = 0) : (Z.toArray(V.__data, W), W += pt.storage / Float32Array.BYTES_PER_ELEMENT)
                        }
                        i.bufferSubData(i.UNIFORM_BUFFER, O, V.__data)
                    }
                }
            }
            i.bindBuffer(i.UNIFORM_BUFFER, null)
        }

        function h(x, E, b, S) {
            let v = x.value,
                L = E + "_" + b;
            if (S[L] === void 0) return typeof v == "number" || typeof v == "boolean" ? S[L] = v : S[L] = v.clone(), !0;
            {
                let I = S[L];
                if (typeof v == "number" || typeof v == "boolean") {
                    if (I !== v) return S[L] = v, !0
                } else if (I.equals(v) === !1) return I.copy(v), !0
            }
            return !1
        }

        function y(x) {
            let E = x.uniforms,
                b = 0,
                S = 16;
            for (let L = 0, I = E.length; L < I; L++) {
                let C = Array.isArray(E[L]) ? E[L] : [E[L]];
                for (let _ = 0, V = C.length; _ < V; _++) {
                    let O = C[_],
                        H = Array.isArray(O.value) ? O.value : [O.value];
                    for (let W = 0, Q = H.length; W < Q; W++) {
                        let Z = H[W],
                            pt = g(Z),
                            $ = b % S,
                            tt = $ % pt.boundary,
                            J = $ + tt;
                        b += tt, J !== 0 && S - J < pt.storage && (b += S - J), O.__data = new Float32Array(pt.storage / Float32Array.BYTES_PER_ELEMENT), O.__offset = b, b += pt.storage
                    }
                }
            }
            let v = b % S;
            return v > 0 && (b += S - v), x.__size = b, x.__cache = {}, this
        }

        function g(x) {
            let E = {
                boundary: 0,
                storage: 0
            };
            return typeof x == "number" || typeof x == "boolean" ? (E.boundary = 4, E.storage = 4) : x.isVector2 ? (E.boundary = 8, E.storage = 8) : x.isVector3 || x.isColor ? (E.boundary = 16, E.storage = 12) : x.isVector4 ? (E.boundary = 16, E.storage = 16) : x.isMatrix3 ? (E.boundary = 48, E.storage = 48) : x.isMatrix4 ? (E.boundary = 64, E.storage = 64) : x.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", x), E
        }

        function d(x) {
            let E = x.target;
            E.removeEventListener("dispose", d);
            let b = s.indexOf(E.__bindingPointIndex);
            s.splice(b, 1), i.deleteBuffer(o[E.id]), delete o[E.id], delete r[E.id]
        }

        function m() {
            for (let x in o) i.deleteBuffer(o[x]);
            s = [], o = {}, r = {}
        }
        return {
            bind: p,
            update: f,
            dispose: m
        }
    }
    var Lf = class {
        constructor(t = {}) {
            let {
                canvas: e = a2(),
                context: n = null,
                depth: o = !0,
                stencil: r = !1,
                alpha: s = !1,
                antialias: a = !1,
                premultipliedAlpha: p = !0,
                preserveDrawingBuffer: f = !1,
                powerPreference: u = "default",
                failIfMajorPerformanceCaveat: l = !1,
                reversedDepthBuffer: c = !1
            } = t;
            this.isWebGLRenderer = !0;
            let h;
            if (n !== null) {
                if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
                h = n.getContextAttributes().alpha
            } else h = s;
            let y = new Uint32Array(4),
                g = new Int32Array(4),
                d = null,
                m = null,
                x = [],
                E = [];
            this.domElement = e, this.debug = {
                checkShaderErrors: !0,
                onShaderError: null
            }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.toneMapping = Di, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
            let b = this,
                S = !1;
            this._outputColorSpace = Ue;
            let v = 0,
                L = 0,
                I = null,
                C = -1,
                _ = null,
                V = new se,
                O = new se,
                H = null,
                W = new yt(0),
                Q = 0,
                Z = e.width,
                pt = e.height,
                $ = 1,
                tt = null,
                J = null,
                Rt = new se(0, 0, Z, pt),
                Gt = new se(0, 0, Z, pt),
                pe = !1,
                me = new Rr,
                ie = !1,
                X = !1,
                j = new kt,
                Et = new D,
                vt = new se,
                Ct = {
                    background: null,
                    fog: null,
                    environment: null,
                    overrideMaterial: null,
                    isScene: !0
                },
                Yt = !1;

            function nt() {
                return I === null ? $ : 1
            }
            let R = n;

            function lt(A, U) {
                return e.getContext(A, U)
            }
            try {
                let A = {
                    alpha: !0,
                    depth: o,
                    stencil: r,
                    antialias: a,
                    premultipliedAlpha: p,
                    preserveDrawingBuffer: f,
                    powerPreference: u,
                    failIfMajorPerformanceCaveat: l
                };
                if ("setAttribute" in e && e.setAttribute("data-engine", `three.js r${"180"}`), e.addEventListener("webglcontextlost", ct, !1), e.addEventListener("webglcontextrestored", Tt, !1), e.addEventListener("webglcontextcreationerror", et, !1), R === null) {
                    let U = "webgl2";
                    if (R = lt(U, A), R === null) throw lt(U) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.")
                }
            } catch (A) {
                throw console.error("THREE.WebGLRenderer: " + A.message), A
            }
            let it, ut, ht, zt, dt, It, de, De, M, w, B, q, K, G, Vt, ft, Lt, St, rt, wt, Ht, Mt, gt, qt;

            function N() {
                it = new py(R), it.init(), Mt = new k4(R, it), ut = new ey(R, it, t, Mt), ht = new P4(R, it), ut.reversedDepthBuffer && c && ht.buffers.depth.setReversed(!0), zt = new ly(R), dt = new A4, It = new B4(R, it, ht, dt, ut, Mt, zt), de = new iy(b), De = new ay(b), M = new g3(R), gt = new K0(R, M), w = new fy(R, M, zt, gt), B = new hy(R, w, M, zt), rt = new cy(R, ut, It), ft = new ny(dt), q = new _4(b, de, De, it, ut, gt, ft), K = new $4(b, dt), G = new R4, Vt = new I4(it), St = new J0(b, de, De, ht, B, h, p), Lt = new U4(b, B, ut), qt = new W4(R, zt, ut, ht), wt = new ty(R, it, zt), Ht = new uy(R, it, zt), zt.programs = q.programs, b.capabilities = ut, b.extensions = it, b.properties = dt, b.renderLists = G, b.shadowMap = Lt, b.state = ht, b.info = zt
            }
            N();
            let st = new Sl(b, R);
            this.xr = st, this.getContext = function() {
                return R
            }, this.getContextAttributes = function() {
                return R.getContextAttributes()
            }, this.forceContextLoss = function() {
                let A = it.get("WEBGL_lose_context");
                A && A.loseContext()
            }, this.forceContextRestore = function() {
                let A = it.get("WEBGL_lose_context");
                A && A.restoreContext()
            }, this.getPixelRatio = function() {
                return $
            }, this.setPixelRatio = function(A) {
                A !== void 0 && ($ = A, this.setSize(Z, pt, !1))
            }, this.getSize = function(A) {
                return A.set(Z, pt)
            }, this.setSize = function(A, U, F = !0) {
                if (st.isPresenting) {
                    console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
                    return
                }
                Z = A, pt = U, e.width = Math.floor(A * $), e.height = Math.floor(U * $), F === !0 && (e.style.width = A + "px", e.style.height = U + "px"), this.setViewport(0, 0, A, U)
            }, this.getDrawingBufferSize = function(A) {
                return A.set(Z * $, pt * $).floor()
            }, this.setDrawingBufferSize = function(A, U, F) {
                Z = A, pt = U, $ = F, e.width = Math.floor(A * F), e.height = Math.floor(U * F), this.setViewport(0, 0, A, U)
            }, this.getCurrentViewport = function(A) {
                return A.copy(V)
            }, this.getViewport = function(A) {
                return A.copy(Rt)
            }, this.setViewport = function(A, U, F, z) {
                A.isVector4 ? Rt.set(A.x, A.y, A.z, A.w) : Rt.set(A, U, F, z), ht.viewport(V.copy(Rt).multiplyScalar($).round())
            }, this.getScissor = function(A) {
                return A.copy(Gt)
            }, this.setScissor = function(A, U, F, z) {
                A.isVector4 ? Gt.set(A.x, A.y, A.z, A.w) : Gt.set(A, U, F, z), ht.scissor(O.copy(Gt).multiplyScalar($).round())
            }, this.getScissorTest = function() {
                return pe
            }, this.setScissorTest = function(A) {
                ht.setScissorTest(pe = A)
            }, this.setOpaqueSort = function(A) {
                tt = A
            }, this.setTransparentSort = function(A) {
                J = A
            }, this.getClearColor = function(A) {
                return A.copy(St.getClearColor())
            }, this.setClearColor = function() {
                St.setClearColor(...arguments)
            }, this.getClearAlpha = function() {
                return St.getClearAlpha()
            }, this.setClearAlpha = function() {
                St.setClearAlpha(...arguments)
            }, this.clear = function(A = !0, U = !0, F = !0) {
                let z = 0;
                if (A) {
                    let P = !1;
                    if (I !== null) {
                        let ot = I.texture.format;
                        P = ot === Wp || ot === $p || ot === zp
                    }
                    if (P) {
                        let ot = I.texture.type,
                            bt = ot === Wn || ot === Ji || ot === Or || ot === Pr || ot === kp || ot === Hp,
                            _t = St.getClearColor(),
                            xt = St.getClearAlpha(),
                            Bt = _t.r,
                            Ft = _t.g,
                            Ut = _t.b;
                        bt ? (y[0] = Bt, y[1] = Ft, y[2] = Ut, y[3] = xt, R.clearBufferuiv(R.COLOR, 0, y)) : (g[0] = Bt, g[1] = Ft, g[2] = Ut, g[3] = xt, R.clearBufferiv(R.COLOR, 0, g))
                    } else z |= R.COLOR_BUFFER_BIT
                }
                U && (z |= R.DEPTH_BUFFER_BIT), F && (z |= R.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), R.clear(z)
            }, this.clearColor = function() {
                this.clear(!0, !1, !1)
            }, this.clearDepth = function() {
                this.clear(!1, !0, !1)
            }, this.clearStencil = function() {
                this.clear(!1, !1, !0)
            }, this.dispose = function() {
                e.removeEventListener("webglcontextlost", ct, !1), e.removeEventListener("webglcontextrestored", Tt, !1), e.removeEventListener("webglcontextcreationerror", et, !1), St.dispose(), G.dispose(), Vt.dispose(), dt.dispose(), de.dispose(), De.dispose(), B.dispose(), gt.dispose(), qt.dispose(), q.dispose(), st.dispose(), st.removeEventListener("sessionstart", Qn), st.removeEventListener("sessionend", Vc), lo.stop()
            };

            function ct(A) {
                A.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), S = !0
            }

            function Tt() {
                console.log("THREE.WebGLRenderer: Context Restored."), S = !1;
                let A = zt.autoReset,
                    U = Lt.enabled,
                    F = Lt.autoUpdate,
                    z = Lt.needsUpdate,
                    P = Lt.type;
                N(), zt.autoReset = A, Lt.enabled = U, Lt.autoUpdate = F, Lt.needsUpdate = z, Lt.type = P
            }

            function et(A) {
                console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", A.statusMessage)
            }

            function Y(A) {
                let U = A.target;
                U.removeEventListener("dispose", Y), At(U)
            }

            function At(A) {
                Wt(A), dt.remove(A)
            }

            function Wt(A) {
                let U = dt.get(A).programs;
                U !== void 0 && (U.forEach(function(F) {
                    q.releaseProgram(F)
                }), A.isShaderMaterial && q.releaseShaderCache(A))
            }
            this.renderBufferDirect = function(A, U, F, z, P, ot) {
                U === null && (U = Ct);
                let bt = P.isMesh && P.matrixWorld.determinant() < 0,
                    _t = km(A, U, F, z, P);
                ht.setMaterial(z, bt);
                let xt = F.index,
                    Bt = 1;
                if (z.wireframe === !0) {
                    if (xt = w.getWireframeAttribute(F), xt === void 0) return;
                    Bt = 2
                }
                let Ft = F.drawRange,
                    Ut = F.attributes.position,
                    te = Ft.start * Bt,
                    ye = (Ft.start + Ft.count) * Bt;
                ot !== null && (te = Math.max(te, ot.start * Bt), ye = Math.min(ye, (ot.start + ot.count) * Bt)), xt !== null ? (te = Math.max(te, 0), ye = Math.min(ye, xt.count)) : Ut != null && (te = Math.max(te, 0), ye = Math.min(ye, Ut.count));
                let Se = ye - te;
                if (Se < 0 || Se === 1 / 0) return;
                gt.setup(P, z, _t, F, xt);
                let _e, Ee = wt;
                if (xt !== null && (_e = M.get(xt), Ee = Ht, Ee.setIndex(_e)), P.isMesh) z.wireframe === !0 ? (ht.setLineWidth(z.wireframeLinewidth * nt()), Ee.setMode(R.LINES)) : Ee.setMode(R.TRIANGLES);
                else if (P.isLine) {
                    let Pt = z.linewidth;
                    Pt === void 0 && (Pt = 1), ht.setLineWidth(Pt * nt()), P.isLineSegments ? Ee.setMode(R.LINES) : P.isLineLoop ? Ee.setMode(R.LINE_LOOP) : Ee.setMode(R.LINE_STRIP)
                } else P.isPoints ? Ee.setMode(R.POINTS) : P.isSprite && Ee.setMode(R.TRIANGLES);
                if (P.isBatchedMesh)
                    if (P._multiDrawInstances !== null) Er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."), Ee.renderMultiDrawInstances(P._multiDrawStarts, P._multiDrawCounts, P._multiDrawCount, P._multiDrawInstances);
                    else if (it.get("WEBGL_multi_draw")) Ee.renderMultiDraw(P._multiDrawStarts, P._multiDrawCounts, P._multiDrawCount);
                else {
                    let Pt = P._multiDrawStarts,
                        Ce = P._multiDrawCounts,
                        re = P._multiDrawCount,
                        dn = xt ? M.get(xt).bytesPerElement : 1,
                        tr = dt.get(z).currentProgram.getUniforms();
                    for (let yn = 0; yn < re; yn++) tr.setValue(R, "_gl_DrawID", yn), Ee.render(Pt[yn] / dn, Ce[yn])
                } else if (P.isInstancedMesh) Ee.renderInstances(te, Se, P.count);
                else if (F.isInstancedBufferGeometry) {
                    let Pt = F._maxInstanceCount !== void 0 ? F._maxInstanceCount : 1 / 0,
                        Ce = Math.min(F.instanceCount, Pt);
                    Ee.renderInstances(te, Se, Ce)
                } else Ee.render(te, Se)
            };

            function Te(A, U, F) {
                A.transparent === !0 && A.side === Ze && A.forceSinglePass === !1 ? (A.side = on, A.needsUpdate = !0, Ea(A, U, F), A.side = Fn, A.needsUpdate = !0, Ea(A, U, F), A.side = Ze) : Ea(A, U, F)
            }
            this.compile = function(A, U, F = null) {
                F === null && (F = A), m = Vt.get(F), m.init(U), E.push(m), F.traverseVisible(function(P) {
                    P.isLight && P.layers.test(U.layers) && (m.pushLight(P), P.castShadow && m.pushShadow(P))
                }), A !== F && A.traverseVisible(function(P) {
                    P.isLight && P.layers.test(U.layers) && (m.pushLight(P), P.castShadow && m.pushShadow(P))
                }), m.setupLights();
                let z = new Set;
                return A.traverse(function(P) {
                    if (!(P.isMesh || P.isPoints || P.isLine || P.isSprite)) return;
                    let ot = P.material;
                    if (ot)
                        if (Array.isArray(ot))
                            for (let bt = 0; bt < ot.length; bt++) {
                                let _t = ot[bt];
                                Te(_t, F, P), z.add(_t)
                            } else Te(ot, F, P), z.add(ot)
                }), m = E.pop(), z
            }, this.compileAsync = function(A, U, F = null) {
                let z = this.compile(A, U, F);
                return new Promise(P => {
                    function ot() {
                        if (z.forEach(function(bt) {
                                dt.get(bt).currentProgram.isReady() && z.delete(bt)
                            }), z.size === 0) {
                            P(A);
                            return
                        }
                        setTimeout(ot, 10)
                    }
                    it.get("KHR_parallel_shader_compile") !== null ? ot() : setTimeout(ot, 10)
                })
            };
            let ue = null;

            function yi(A) {
                ue && ue(A)
            }

            function Qn() {
                lo.stop()
            }

            function Vc() {
                lo.start()
            }
            let lo = new k2;
            lo.setAnimationLoop(yi), typeof self < "u" && lo.setContext(self), this.setAnimationLoop = function(A) {
                ue = A, st.setAnimationLoop(A), A === null ? lo.stop() : lo.start()
            }, st.addEventListener("sessionstart", Qn), st.addEventListener("sessionend", Vc), this.render = function(A, U) {
                if (U !== void 0 && U.isCamera !== !0) {
                    console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
                    return
                }
                if (S === !0) return;
                if (A.matrixWorldAutoUpdate === !0 && A.updateMatrixWorld(), U.parent === null && U.matrixWorldAutoUpdate === !0 && U.updateMatrixWorld(), st.enabled === !0 && st.isPresenting === !0 && (st.cameraAutoUpdate === !0 && st.updateCamera(U), U = st.getCamera()), A.isScene === !0 && A.onBeforeRender(b, A, U, I), m = Vt.get(A, E.length), m.init(U), E.push(m), j.multiplyMatrices(U.projectionMatrix, U.matrixWorldInverse), me.setFromProjectionMatrix(j, Hn, U.reversedDepth), X = this.localClippingEnabled, ie = ft.init(this.clippingPlanes, X), d = G.get(A, x.length), d.init(), x.push(d), st.enabled === !0 && st.isPresenting === !0) {
                    let ot = b.xr.getDepthSensingMesh();
                    ot !== null && nu(ot, U, -1 / 0, b.sortObjects)
                }
                nu(A, U, 0, b.sortObjects), d.finish(), b.sortObjects === !0 && d.sort(tt, J), Yt = st.enabled === !1 || st.isPresenting === !1 || st.hasDepthSensing() === !1, Yt && St.addToRenderList(d, A), this.info.render.frame++, ie === !0 && ft.beginShadows();
                let F = m.state.shadowsArray;
                Lt.render(F, A, U), ie === !0 && ft.endShadows(), this.info.autoReset === !0 && this.info.reset();
                let z = d.opaque,
                    P = d.transmissive;
                if (m.setupLights(), U.isArrayCamera) {
                    let ot = U.cameras;
                    if (P.length > 0)
                        for (let bt = 0, _t = ot.length; bt < _t; bt++) {
                            let xt = ot[bt];
                            Uc(z, P, A, xt)
                        }
                    Yt && St.render(A);
                    for (let bt = 0, _t = ot.length; bt < _t; bt++) {
                        let xt = ot[bt];
                        Nc(d, A, xt, xt.viewport)
                    }
                } else P.length > 0 && Uc(z, P, A, U), Yt && St.render(A), Nc(d, A, U);
                I !== null && L === 0 && (It.updateMultisampleRenderTarget(I), It.updateRenderTargetMipmap(I)), A.isScene === !0 && A.onAfterRender(b, A, U), gt.resetDefaultState(), C = -1, _ = null, E.pop(), E.length > 0 ? (m = E[E.length - 1], ie === !0 && ft.setGlobalState(b.clippingPlanes, m.state.camera)) : m = null, x.pop(), x.length > 0 ? d = x[x.length - 1] : d = null
            };

            function nu(A, U, F, z) {
                if (A.visible === !1) return;
                if (A.layers.test(U.layers)) {
                    if (A.isGroup) F = A.renderOrder;
                    else if (A.isLOD) A.autoUpdate === !0 && A.update(U);
                    else if (A.isLight) m.pushLight(A), A.castShadow && m.pushShadow(A);
                    else if (A.isSprite) {
                        if (!A.frustumCulled || me.intersectsSprite(A)) {
                            z && vt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(j);
                            let bt = B.update(A),
                                _t = A.material;
                            _t.visible && d.push(A, bt, _t, F, vt.z, null)
                        }
                    } else if ((A.isMesh || A.isLine || A.isPoints) && (!A.frustumCulled || me.intersectsObject(A))) {
                        let bt = B.update(A),
                            _t = A.material;
                        if (z && (A.boundingSphere !== void 0 ? (A.boundingSphere === null && A.computeBoundingSphere(), vt.copy(A.boundingSphere.center)) : (bt.boundingSphere === null && bt.computeBoundingSphere(), vt.copy(bt.boundingSphere.center)), vt.applyMatrix4(A.matrixWorld).applyMatrix4(j)), Array.isArray(_t)) {
                            let xt = bt.groups;
                            for (let Bt = 0, Ft = xt.length; Bt < Ft; Bt++) {
                                let Ut = xt[Bt],
                                    te = _t[Ut.materialIndex];
                                te && te.visible && d.push(A, bt, te, F, vt.z, Ut)
                            }
                        } else _t.visible && d.push(A, bt, _t, F, vt.z, null)
                    }
                }
                let ot = A.children;
                for (let bt = 0, _t = ot.length; bt < _t; bt++) nu(ot[bt], U, F, z)
            }

            function Nc(A, U, F, z) {
                let P = A.opaque,
                    ot = A.transmissive,
                    bt = A.transparent;
                m.setupLightsView(F), ie === !0 && ft.setGlobalState(b.clippingPlanes, F), z && ht.viewport(V.copy(z)), P.length > 0 && wa(P, U, F), ot.length > 0 && wa(ot, U, F), bt.length > 0 && wa(bt, U, F), ht.buffers.depth.setTest(!0), ht.buffers.depth.setMask(!0), ht.buffers.color.setMask(!0), ht.setPolygonOffset(!1)
            }

            function Uc(A, U, F, z) {
                if ((F.isScene === !0 ? F.overrideMaterial : null) !== null) return;
                m.state.transmissionRenderTarget[z.id] === void 0 && (m.state.transmissionRenderTarget[z.id] = new Fe(1, 1, {
                    generateMipmaps: !0,
                    type: it.has("EXT_color_buffer_half_float") || it.has("EXT_color_buffer_float") ? hn : Wn,
                    minFilter: xn,
                    samples: 4,
                    stencilBuffer: r,
                    resolveDepthBuffer: !1,
                    resolveStencilBuffer: !1,
                    colorSpace: jt.workingColorSpace
                }));
                let ot = m.state.transmissionRenderTarget[z.id],
                    bt = z.viewport || V;
                ot.setSize(bt.z * b.transmissionResolutionScale, bt.w * b.transmissionResolutionScale);
                let _t = b.getRenderTarget(),
                    xt = b.getActiveCubeFace(),
                    Bt = b.getActiveMipmapLevel();
                b.setRenderTarget(ot), b.getClearColor(W), Q = b.getClearAlpha(), Q < 1 && b.setClearColor(16777215, .5), b.clear(), Yt && St.render(F);
                let Ft = b.toneMapping;
                b.toneMapping = Di;
                let Ut = z.viewport;
                if (z.viewport !== void 0 && (z.viewport = void 0), m.setupLightsView(z), ie === !0 && ft.setGlobalState(b.clippingPlanes, z), wa(A, F, z), It.updateMultisampleRenderTarget(ot), It.updateRenderTargetMipmap(ot), it.has("WEBGL_multisampled_render_to_texture") === !1) {
                    let te = !1;
                    for (let ye = 0, Se = U.length; ye < Se; ye++) {
                        let _e = U[ye],
                            Ee = _e.object,
                            Pt = _e.geometry,
                            Ce = _e.material,
                            re = _e.group;
                        if (Ce.side === Ze && Ee.layers.test(z.layers)) {
                            let dn = Ce.side;
                            Ce.side = on, Ce.needsUpdate = !0, Oc(Ee, F, z, Pt, Ce, re), Ce.side = dn, Ce.needsUpdate = !0, te = !0
                        }
                    }
                    te === !0 && (It.updateMultisampleRenderTarget(ot), It.updateRenderTargetMipmap(ot))
                }
                b.setRenderTarget(_t, xt, Bt), b.setClearColor(W, Q), Ut !== void 0 && (z.viewport = Ut), b.toneMapping = Ft
            }

            function wa(A, U, F) {
                let z = U.isScene === !0 ? U.overrideMaterial : null;
                for (let P = 0, ot = A.length; P < ot; P++) {
                    let bt = A[P],
                        _t = bt.object,
                        xt = bt.geometry,
                        Bt = bt.group,
                        Ft = bt.material;
                    Ft.allowOverride === !0 && z !== null && (Ft = z), _t.layers.test(F.layers) && Oc(_t, U, F, xt, Ft, Bt)
                }
            }

            function Oc(A, U, F, z, P, ot) {
                A.onBeforeRender(b, U, F, z, P, ot), A.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse, A.matrixWorld), A.normalMatrix.getNormalMatrix(A.modelViewMatrix), P.onBeforeRender(b, U, F, z, A, ot), P.transparent === !0 && P.side === Ze && P.forceSinglePass === !1 ? (P.side = on, P.needsUpdate = !0, b.renderBufferDirect(F, U, z, P, A, ot), P.side = Fn, P.needsUpdate = !0, b.renderBufferDirect(F, U, z, P, A, ot), P.side = Ze) : b.renderBufferDirect(F, U, z, P, A, ot), A.onAfterRender(b, U, F, z, P, ot)
            }

            function Ea(A, U, F) {
                U.isScene !== !0 && (U = Ct);
                let z = dt.get(A),
                    P = m.state.lights,
                    ot = m.state.shadowsArray,
                    bt = P.state.version,
                    _t = q.getParameters(A, P.state, ot, U, F),
                    xt = q.getProgramCacheKey(_t),
                    Bt = z.programs;
                z.environment = A.isMeshStandardMaterial ? U.environment : null, z.fog = U.fog, z.envMap = (A.isMeshStandardMaterial ? De : de).get(A.envMap || z.environment), z.envMapRotation = z.environment !== null && A.envMap === null ? U.environmentRotation : A.envMapRotation, Bt === void 0 && (A.addEventListener("dispose", Y), Bt = new Map, z.programs = Bt);
                let Ft = Bt.get(xt);
                if (Ft !== void 0) {
                    if (z.currentProgram === Ft && z.lightsStateVersion === bt) return Bc(A, _t), Ft
                } else _t.uniforms = q.getUniforms(A), A.onBeforeCompile(_t, b), hLift(A, _t), Ft = q.acquireProgram(_t, xt), Bt.set(xt, Ft), z.uniforms = _t.uniforms;
                let Ut = z.uniforms;
                return (!A.isShaderMaterial && !A.isRawShaderMaterial || A.clipping === !0) && (Ut.clippingPlanes = ft.uniform), Bc(A, _t), z.needsLights = Fm(A), z.lightsStateVersion = bt, z.needsLights && (Ut.ambientLightColor.value = P.state.ambient, Ut.lightProbe.value = P.state.probe, Ut.directionalLights.value = P.state.directional, Ut.directionalLightShadows.value = P.state.directionalShadow, Ut.spotLights.value = P.state.spot, Ut.spotLightShadows.value = P.state.spotShadow, Ut.rectAreaLights.value = P.state.rectArea, Ut.ltc_1.value = P.state.rectAreaLTC1, Ut.ltc_2.value = P.state.rectAreaLTC2, Ut.pointLights.value = P.state.point, Ut.pointLightShadows.value = P.state.pointShadow, Ut.hemisphereLights.value = P.state.hemi, Ut.directionalShadowMap.value = P.state.directionalShadowMap, Ut.directionalShadowMatrix.value = P.state.directionalShadowMatrix, Ut.spotShadowMap.value = P.state.spotShadowMap, Ut.spotLightMatrix.value = P.state.spotLightMatrix, Ut.spotLightMap.value = P.state.spotLightMap, Ut.pointShadowMap.value = P.state.pointShadowMap, Ut.pointShadowMatrix.value = P.state.pointShadowMatrix), z.currentProgram = Ft, z.uniformsList = null, Ft
            }

            function Pc(A) {
                if (A.uniformsList === null) {
                    let U = A.currentProgram.getUniforms();
                    A.uniformsList = zr.seqWithValue(U.seq, A.uniforms)
                }
                return A.uniformsList
            }

            function Bc(A, U) {
                let F = dt.get(A);
                F.outputColorSpace = U.outputColorSpace, F.batching = U.batching, F.batchingColor = U.batchingColor, F.instancing = U.instancing, F.instancingColor = U.instancingColor, F.instancingMorph = U.instancingMorph, F.skinning = U.skinning, F.morphTargets = U.morphTargets, F.morphNormals = U.morphNormals, F.morphColors = U.morphColors, F.morphTargetsCount = U.morphTargetsCount, F.numClippingPlanes = U.numClippingPlanes, F.numIntersection = U.numClipIntersection, F.vertexAlphas = U.vertexAlphas, F.vertexTangents = U.vertexTangents, F.toneMapping = U.toneMapping
            }

            function km(A, U, F, z, P) {
                U.isScene !== !0 && (U = Ct), It.resetTextureUnits();
                let ot = U.fog,
                    bt = z.isMeshStandardMaterial ? U.environment : null,
                    _t = I === null ? b.outputColorSpace : I.isXRRenderTarget === !0 ? I.texture.colorSpace : Ge,
                    xt = (z.isMeshStandardMaterial ? De : de).get(z.envMap || bt),
                    Bt = z.vertexColors === !0 && !!F.attributes.color && F.attributes.color.itemSize === 4,
                    Ft = !!F.attributes.tangent && (!!z.normalMap || z.anisotropy > 0),
                    Ut = !!F.morphAttributes.position,
                    te = !!F.morphAttributes.normal,
                    ye = !!F.morphAttributes.color,
                    Se = Di;
                z.toneMapped && (I === null || I.isXRRenderTarget === !0) && (Se = b.toneMapping);
                let _e = F.morphAttributes.position || F.morphAttributes.normal || F.morphAttributes.color,
                    Ee = _e !== void 0 ? _e.length : 0,
                    Pt = dt.get(z),
                    Ce = m.state.lights;
                if (ie === !0 && (X === !0 || A !== _)) {
                    let en = A === _ && z.id === C;
                    ft.setState(z, A, en)
                }
                let re = !1;
                z.version === Pt.__version ? (Pt.needsLights && Pt.lightsStateVersion !== Ce.state.version || Pt.outputColorSpace !== _t || P.isBatchedMesh && Pt.batching === !1 || !P.isBatchedMesh && Pt.batching === !0 || P.isBatchedMesh && Pt.batchingColor === !0 && P.colorTexture === null || P.isBatchedMesh && Pt.batchingColor === !1 && P.colorTexture !== null || P.isInstancedMesh && Pt.instancing === !1 || !P.isInstancedMesh && Pt.instancing === !0 || P.isSkinnedMesh && Pt.skinning === !1 || !P.isSkinnedMesh && Pt.skinning === !0 || P.isInstancedMesh && Pt.instancingColor === !0 && P.instanceColor === null || P.isInstancedMesh && Pt.instancingColor === !1 && P.instanceColor !== null || P.isInstancedMesh && Pt.instancingMorph === !0 && P.morphTexture === null || P.isInstancedMesh && Pt.instancingMorph === !1 && P.morphTexture !== null || Pt.envMap !== xt || z.fog === !0 && Pt.fog !== ot || Pt.numClippingPlanes !== void 0 && (Pt.numClippingPlanes !== ft.numPlanes || Pt.numIntersection !== ft.numIntersection) || Pt.vertexAlphas !== Bt || Pt.vertexTangents !== Ft || Pt.morphTargets !== Ut || Pt.morphNormals !== te || Pt.morphColors !== ye || Pt.toneMapping !== Se || Pt.morphTargetsCount !== Ee) && (re = !0) : (re = !0, Pt.__version = z.version);
                let dn = Pt.currentProgram;
                re === !0 && (dn = Ea(z, U, P));
                let tr = !1,
                    yn = !1,
                    ns = !1,
                    Re = dn.getUniforms(),
                    vn = Pt.uniforms;
                if (ht.useProgram(dn.program) && (tr = !0, yn = !0, ns = !0), z.id !== C && (C = z.id, yn = !0), tr || _ !== A) {
                    ht.buffers.depth.getReversed() && A.reversedDepth !== !0 && (A._reversedDepth = !0, A.updateProjectionMatrix()), Re.setValue(R, "projectionMatrix", A.projectionMatrix), Re.setValue(R, "viewMatrix", A.matrixWorldInverse);
                    let an = Re.map.cameraPosition;
                    an !== void 0 && an.setValue(R, Et.setFromMatrixPosition(A.matrixWorld)), ut.logarithmicDepthBuffer && Re.setValue(R, "logDepthBufFC", 2 / (Math.log(A.far + 1) / Math.LN2)), (z.isMeshPhongMaterial || z.isMeshToonMaterial || z.isMeshLambertMaterial || z.isMeshBasicMaterial || z.isMeshStandardMaterial || z.isShaderMaterial) && Re.setValue(R, "isOrthographic", A.isOrthographicCamera === !0), _ !== A && (_ = A, yn = !0, ns = !0)
                }
                if (P.isSkinnedMesh) {
                    Re.setOptional(R, P, "bindMatrix"), Re.setOptional(R, P, "bindMatrixInverse");
                    let en = P.skeleton;
                    en && (en.boneTexture === null && en.computeBoneTexture(), Re.setValue(R, "boneTexture", en.boneTexture, It))
                }
                P.isBatchedMesh && (Re.setOptional(R, P, "batchingTexture"), Re.setValue(R, "batchingTexture", P._matricesTexture, It), Re.setOptional(R, P, "batchingIdTexture"), Re.setValue(R, "batchingIdTexture", P._indirectTexture, It), Re.setOptional(R, P, "batchingColorTexture"), P._colorsTexture !== null && Re.setValue(R, "batchingColorTexture", P._colorsTexture, It));
                let Ln = F.morphAttributes;
                if ((Ln.position !== void 0 || Ln.normal !== void 0 || Ln.color !== void 0) && rt.update(P, F, dn), (yn || Pt.receiveShadow !== P.receiveShadow) && (Pt.receiveShadow = P.receiveShadow, Re.setValue(R, "receiveShadow", P.receiveShadow)), z.isMeshGouraudMaterial && z.envMap !== null && (vn.envMap.value = xt, vn.flipEnvMap.value = xt.isCubeTexture && xt.isRenderTargetTexture === !1 ? -1 : 1), z.isMeshStandardMaterial && z.envMap === null && U.environment !== null && (vn.envMapIntensity.value = U.environmentIntensity), yn && (Re.setValue(R, "toneMappingExposure", b.toneMappingExposure), Pt.needsLights && Hm(vn, ns), ot && z.fog === !0 && K.refreshFogUniforms(vn, ot), K.refreshMaterialUniforms(vn, z, $, pt, m.state.transmissionRenderTarget[A.id]), zr.upload(R, Pc(Pt), vn, It)), z.isShaderMaterial && z.uniformsNeedUpdate === !0 && (zr.upload(R, Pc(Pt), vn, It), z.uniformsNeedUpdate = !1), z.isSpriteMaterial && Re.setValue(R, "center", P.center), Re.setValue(R, "modelViewMatrix", P.modelViewMatrix), Re.setValue(R, "normalMatrix", P.normalMatrix), Re.setValue(R, "modelMatrix", P.matrixWorld), z.isShaderMaterial || z.isRawShaderMaterial) {
                    let en = z.uniformsGroups;
                    for (let an = 0, iu = en.length; an < iu; an++) {
                        let co = en[an];
                        qt.update(co, dn), qt.bind(co, dn)
                    }
                }
                return dn
            }

            function Hm(A, U) {
                A.ambientLightColor.needsUpdate = U, A.lightProbe.needsUpdate = U, A.directionalLights.needsUpdate = U, A.directionalLightShadows.needsUpdate = U, A.pointLights.needsUpdate = U, A.pointLightShadows.needsUpdate = U, A.spotLights.needsUpdate = U, A.spotLightShadows.needsUpdate = U, A.rectAreaLights.needsUpdate = U, A.hemisphereLights.needsUpdate = U
            }

            function Fm(A) {
                return A.isMeshLambertMaterial || A.isMeshToonMaterial || A.isMeshPhongMaterial || A.isMeshStandardMaterial || A.isShadowMaterial || A.isShaderMaterial && A.lights === !0
            }
            this.getActiveCubeFace = function() {
                return v
            }, this.getActiveMipmapLevel = function() {
                return L
            }, this.getRenderTarget = function() {
                return I
            }, this.setRenderTargetTextures = function(A, U, F) {
                let z = dt.get(A);
                z.__autoAllocateDepthBuffer = A.resolveDepthBuffer === !1, z.__autoAllocateDepthBuffer === !1 && (z.__useRenderToTexture = !1), dt.get(A.texture).__webglTexture = U, dt.get(A.depthTexture).__webglTexture = z.__autoAllocateDepthBuffer ? void 0 : F, z.__hasExternalTextures = !0
            }, this.setRenderTargetFramebuffer = function(A, U) {
                let F = dt.get(A);
                F.__webglFramebuffer = U, F.__useDefaultFramebuffer = U === void 0
            };
            let zm = R.createFramebuffer();
            this.setRenderTarget = function(A, U = 0, F = 0) {
                I = A, v = U, L = F;
                let z = !0,
                    P = null,
                    ot = !1,
                    bt = !1;
                if (A) {
                    let xt = dt.get(A);
                    if (xt.__useDefaultFramebuffer !== void 0) ht.bindFramebuffer(R.FRAMEBUFFER, null), z = !1;
                    else if (xt.__webglFramebuffer === void 0) It.setupRenderTarget(A);
                    else if (xt.__hasExternalTextures) It.rebindTextures(A, dt.get(A.texture).__webglTexture, dt.get(A.depthTexture).__webglTexture);
                    else if (A.depthBuffer) {
                        let Ut = A.depthTexture;
                        if (xt.__boundDepthTexture !== Ut) {
                            if (Ut !== null && dt.has(Ut) && (A.width !== Ut.image.width || A.height !== Ut.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
                            It.setupDepthRenderbuffer(A)
                        }
                    }
                    let Bt = A.texture;
                    (Bt.isData3DTexture || Bt.isDataArrayTexture || Bt.isCompressedArrayTexture) && (bt = !0);
                    let Ft = dt.get(A).__webglFramebuffer;
                    A.isWebGLCubeRenderTarget ? (Array.isArray(Ft[U]) ? P = Ft[U][F] : P = Ft[U], ot = !0) : A.samples > 0 && It.useMultisampledRTT(A) === !1 ? P = dt.get(A).__webglMultisampledFramebuffer : Array.isArray(Ft) ? P = Ft[F] : P = Ft, V.copy(A.viewport), O.copy(A.scissor), H = A.scissorTest
                } else V.copy(Rt).multiplyScalar($).floor(), O.copy(Gt).multiplyScalar($).floor(), H = pe;
                if (F !== 0 && (P = zm), ht.bindFramebuffer(R.FRAMEBUFFER, P) && z && ht.drawBuffers(A, P), ht.viewport(V), ht.scissor(O), ht.setScissorTest(H), ot) {
                    let xt = dt.get(A.texture);
                    R.framebufferTexture2D(R.FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_CUBE_MAP_POSITIVE_X + U, xt.__webglTexture, F)
                } else if (bt) {
                    let xt = U;
                    for (let Bt = 0; Bt < A.textures.length; Bt++) {
                        let Ft = dt.get(A.textures[Bt]);
                        R.framebufferTextureLayer(R.FRAMEBUFFER, R.COLOR_ATTACHMENT0 + Bt, Ft.__webglTexture, F, xt)
                    }
                } else if (A !== null && F !== 0) {
                    let xt = dt.get(A.texture);
                    R.framebufferTexture2D(R.FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_2D, xt.__webglTexture, F)
                }
                C = -1
            }, this.readRenderTargetPixels = function(A, U, F, z, P, ot, bt, _t = 0) {
                if (!(A && A.isWebGLRenderTarget)) {
                    console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
                    return
                }
                let xt = dt.get(A).__webglFramebuffer;
                if (A.isWebGLCubeRenderTarget && bt !== void 0 && (xt = xt[bt]), xt) {
                    ht.bindFramebuffer(R.FRAMEBUFFER, xt);
                    try {
                        let Bt = A.textures[_t],
                            Ft = Bt.format,
                            Ut = Bt.type;
                        if (!ut.textureFormatReadable(Ft)) {
                            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
                            return
                        }
                        if (!ut.textureTypeReadable(Ut)) {
                            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
                            return
                        }
                        U >= 0 && U <= A.width - z && F >= 0 && F <= A.height - P && (A.textures.length > 1 && R.readBuffer(R.COLOR_ATTACHMENT0 + _t), R.readPixels(U, F, z, P, Mt.convert(Ft), Mt.convert(Ut), ot))
                    } finally {
                        let Bt = I !== null ? dt.get(I).__webglFramebuffer : null;
                        ht.bindFramebuffer(R.FRAMEBUFFER, Bt)
                    }
                }
            }, this.readRenderTargetPixelsAsync = async function(A, U, F, z, P, ot, bt, _t = 0) {
                if (!(A && A.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
                let xt = dt.get(A).__webglFramebuffer;
                if (A.isWebGLCubeRenderTarget && bt !== void 0 && (xt = xt[bt]), xt)
                    if (U >= 0 && U <= A.width - z && F >= 0 && F <= A.height - P) {
                        ht.bindFramebuffer(R.FRAMEBUFFER, xt);
                        let Bt = A.textures[_t],
                            Ft = Bt.format,
                            Ut = Bt.type;
                        if (!ut.textureFormatReadable(Ft)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
                        if (!ut.textureTypeReadable(Ut)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
                        let te = R.createBuffer();
                        R.bindBuffer(R.PIXEL_PACK_BUFFER, te), R.bufferData(R.PIXEL_PACK_BUFFER, ot.byteLength, R.STREAM_READ), A.textures.length > 1 && R.readBuffer(R.COLOR_ATTACHMENT0 + _t), R.readPixels(U, F, z, P, Mt.convert(Ft), Mt.convert(Ut), 0);
                        let ye = I !== null ? dt.get(I).__webglFramebuffer : null;
                        ht.bindFramebuffer(R.FRAMEBUFFER, ye);
                        let Se = R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE, 0);
                        return R.flush(), await p2(R, Se, 4), R.bindBuffer(R.PIXEL_PACK_BUFFER, te), R.getBufferSubData(R.PIXEL_PACK_BUFFER, 0, ot), R.deleteBuffer(te), R.deleteSync(Se), ot
                    } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")
            }, this.copyFramebufferToTexture = function(A, U = null, F = 0) {
                let z = Math.pow(2, -F),
                    P = Math.floor(A.image.width * z),
                    ot = Math.floor(A.image.height * z),
                    bt = U !== null ? U.x : 0,
                    _t = U !== null ? U.y : 0;
                It.setTexture2D(A, 0), R.copyTexSubImage2D(R.TEXTURE_2D, F, 0, 0, bt, _t, P, ot), ht.unbindTexture()
            };
            let $m = R.createFramebuffer(),
                Wm = R.createFramebuffer();
            this.copyTextureToTexture = function(A, U, F = null, z = null, P = 0, ot = null) {
                ot === null && (P !== 0 ? (Er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."), ot = P, P = 0) : ot = 0);
                let bt, _t, xt, Bt, Ft, Ut, te, ye, Se, _e = A.isCompressedTexture ? A.mipmaps[ot] : A.image;
                if (F !== null) bt = F.max.x - F.min.x, _t = F.max.y - F.min.y, xt = F.isBox3 ? F.max.z - F.min.z : 1, Bt = F.min.x, Ft = F.min.y, Ut = F.isBox3 ? F.min.z : 0;
                else {
                    let Ln = Math.pow(2, -P);
                    bt = Math.floor(_e.width * Ln), _t = Math.floor(_e.height * Ln), A.isDataArrayTexture ? xt = _e.depth : A.isData3DTexture ? xt = Math.floor(_e.depth * Ln) : xt = 1, Bt = 0, Ft = 0, Ut = 0
                }
                z !== null ? (te = z.x, ye = z.y, Se = z.z) : (te = 0, ye = 0, Se = 0);
                let Ee = Mt.convert(U.format),
                    Pt = Mt.convert(U.type),
                    Ce;
                U.isData3DTexture ? (It.setTexture3D(U, 0), Ce = R.TEXTURE_3D) : U.isDataArrayTexture || U.isCompressedArrayTexture ? (It.setTexture2DArray(U, 0), Ce = R.TEXTURE_2D_ARRAY) : (It.setTexture2D(U, 0), Ce = R.TEXTURE_2D), R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL, U.flipY), R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL, U.premultiplyAlpha), R.pixelStorei(R.UNPACK_ALIGNMENT, U.unpackAlignment);
                let re = R.getParameter(R.UNPACK_ROW_LENGTH),
                    dn = R.getParameter(R.UNPACK_IMAGE_HEIGHT),
                    tr = R.getParameter(R.UNPACK_SKIP_PIXELS),
                    yn = R.getParameter(R.UNPACK_SKIP_ROWS),
                    ns = R.getParameter(R.UNPACK_SKIP_IMAGES);
                R.pixelStorei(R.UNPACK_ROW_LENGTH, _e.width), R.pixelStorei(R.UNPACK_IMAGE_HEIGHT, _e.height), R.pixelStorei(R.UNPACK_SKIP_PIXELS, Bt), R.pixelStorei(R.UNPACK_SKIP_ROWS, Ft), R.pixelStorei(R.UNPACK_SKIP_IMAGES, Ut);
                let Re = A.isDataArrayTexture || A.isData3DTexture,
                    vn = U.isDataArrayTexture || U.isData3DTexture;
                if (A.isDepthTexture) {
                    let Ln = dt.get(A),
                        en = dt.get(U),
                        an = dt.get(Ln.__renderTarget),
                        iu = dt.get(en.__renderTarget);
                    ht.bindFramebuffer(R.READ_FRAMEBUFFER, an.__webglFramebuffer), ht.bindFramebuffer(R.DRAW_FRAMEBUFFER, iu.__webglFramebuffer);
                    for (let co = 0; co < xt; co++) Re && (R.framebufferTextureLayer(R.READ_FRAMEBUFFER, R.COLOR_ATTACHMENT0, dt.get(A).__webglTexture, P, Ut + co), R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER, R.COLOR_ATTACHMENT0, dt.get(U).__webglTexture, ot, Se + co)), R.blitFramebuffer(Bt, Ft, bt, _t, te, ye, bt, _t, R.DEPTH_BUFFER_BIT, R.NEAREST);
                    ht.bindFramebuffer(R.READ_FRAMEBUFFER, null), ht.bindFramebuffer(R.DRAW_FRAMEBUFFER, null)
                } else if (P !== 0 || A.isRenderTargetTexture || dt.has(A)) {
                    let Ln = dt.get(A),
                        en = dt.get(U);
                    ht.bindFramebuffer(R.READ_FRAMEBUFFER, $m), ht.bindFramebuffer(R.DRAW_FRAMEBUFFER, Wm);
                    for (let an = 0; an < xt; an++) Re ? R.framebufferTextureLayer(R.READ_FRAMEBUFFER, R.COLOR_ATTACHMENT0, Ln.__webglTexture, P, Ut + an) : R.framebufferTexture2D(R.READ_FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_2D, Ln.__webglTexture, P), vn ? R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER, R.COLOR_ATTACHMENT0, en.__webglTexture, ot, Se + an) : R.framebufferTexture2D(R.DRAW_FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_2D, en.__webglTexture, ot), P !== 0 ? R.blitFramebuffer(Bt, Ft, bt, _t, te, ye, bt, _t, R.COLOR_BUFFER_BIT, R.NEAREST) : vn ? R.copyTexSubImage3D(Ce, ot, te, ye, Se + an, Bt, Ft, bt, _t) : R.copyTexSubImage2D(Ce, ot, te, ye, Bt, Ft, bt, _t);
                    ht.bindFramebuffer(R.READ_FRAMEBUFFER, null), ht.bindFramebuffer(R.DRAW_FRAMEBUFFER, null)
                } else vn ? A.isDataTexture || A.isData3DTexture ? R.texSubImage3D(Ce, ot, te, ye, Se, bt, _t, xt, Ee, Pt, _e.data) : U.isCompressedArrayTexture ? R.compressedTexSubImage3D(Ce, ot, te, ye, Se, bt, _t, xt, Ee, _e.data) : R.texSubImage3D(Ce, ot, te, ye, Se, bt, _t, xt, Ee, Pt, _e) : A.isDataTexture ? R.texSubImage2D(R.TEXTURE_2D, ot, te, ye, bt, _t, Ee, Pt, _e.data) : A.isCompressedTexture ? R.compressedTexSubImage2D(R.TEXTURE_2D, ot, te, ye, _e.width, _e.height, Ee, _e.data) : R.texSubImage2D(R.TEXTURE_2D, ot, te, ye, bt, _t, Ee, Pt, _e);
                R.pixelStorei(R.UNPACK_ROW_LENGTH, re), R.pixelStorei(R.UNPACK_IMAGE_HEIGHT, dn), R.pixelStorei(R.UNPACK_SKIP_PIXELS, tr), R.pixelStorei(R.UNPACK_SKIP_ROWS, yn), R.pixelStorei(R.UNPACK_SKIP_IMAGES, ns), ot === 0 && U.generateMipmaps && R.generateMipmap(Ce), ht.unbindTexture()
            }, this.initRenderTarget = function(A) {
                dt.get(A).__webglFramebuffer === void 0 && It.setupRenderTarget(A)
            }, this.initTexture = function(A) {
                A.isCubeTexture ? It.setTextureCube(A, 0) : A.isData3DTexture ? It.setTexture3D(A, 0) : A.isDataArrayTexture || A.isCompressedArrayTexture ? It.setTexture2DArray(A, 0) : It.setTexture2D(A, 0), ht.unbindTexture()
            }, this.resetState = function() {
                v = 0, L = 0, I = null, ht.reset(), gt.reset()
            }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", {
                detail: this
            }))
        }
        get coordinateSystem() {
            return Hn
        }
        get outputColorSpace() {
            return this._outputColorSpace
        }
        set outputColorSpace(t) {
            this._outputColorSpace = t;
            let e = this.getContext();
            e.drawingBufferColorSpace = jt._getDrawingBufferColorSpace(t), e.unpackColorSpace = jt._getUnpackColorSpace()
        }
    };
    var Wr = {
        name: "CopyShader",
        uniforms: {
            tDiffuse: {
                value: null
            },
            opacity: {
                value: 1
            }
        },
        vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
        fragmentShader: `

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`
    };
    var _n = class {
            constructor() {
                this.isPass = !0, this.enabled = !0, this.needsSwap = !0, this.clear = !1, this.renderToScreen = !1
            }
            setSize() {}
            render() {
                console.error("THREE.Pass: .render() must be implemented in derived pass.")
            }
            dispose() {}
        },
        G4 = new Si(-1, 1, 1, -1, 0, 1),
        Dl = class extends xe {
            constructor() {
                super(), this.setAttribute("position", new Jt([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new Jt([0, 2, 0, 0, 2, 0], 2))
            }
        },
        Z4 = new Dl,
        Ki = class {
            constructor(t) {
                this._mesh = new $t(Z4, t)
            }
            dispose() {
                this._mesh.geometry.dispose()
            }
            render(t) {
                t.render(this._mesh, G4)
            }
            get material() {
                return this._mesh.material
            }
            set material(t) {
                this._mesh.material = t
            }
        };
    var Df = class extends _n {
        constructor(t, e = "tDiffuse") {
            super(), this.textureID = e, this.uniforms = null, this.material = null, t instanceof we ? (this.uniforms = t.uniforms, this.material = t) : t && (this.uniforms = Vi.clone(t.uniforms), this.material = new we({
                name: t.name !== void 0 ? t.name : "unspecified",
                defines: Object.assign({}, t.defines),
                uniforms: this.uniforms,
                vertexShader: t.vertexShader,
                fragmentShader: t.fragmentShader
            })), this._fsQuad = new Ki(this.material)
        }
        render(t, e, n) {
            this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this._fsQuad.material = this.material, this.renderToScreen ? (t.setRenderTarget(null), this._fsQuad.render(t)) : (t.setRenderTarget(e), this.clear && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), this._fsQuad.render(t))
        }
        dispose() {
            this.material.dispose(), this._fsQuad.dispose()
        }
    };
    var ra = class extends _n {
            constructor(t, e) {
                super(), this.scene = t, this.camera = e, this.clear = !0, this.needsSwap = !1, this.inverse = !1
            }
            render(t, e, n) {
                let o = t.getContext(),
                    r = t.state;
                r.buffers.color.setMask(!1), r.buffers.depth.setMask(!1), r.buffers.color.setLocked(!0), r.buffers.depth.setLocked(!0);
                let s, a;
                this.inverse ? (s = 0, a = 1) : (s = 1, a = 0), r.buffers.stencil.setTest(!0), r.buffers.stencil.setOp(o.REPLACE, o.REPLACE, o.REPLACE), r.buffers.stencil.setFunc(o.ALWAYS, s, 4294967295), r.buffers.stencil.setClear(a), r.buffers.stencil.setLocked(!0), t.setRenderTarget(n), this.clear && t.clear(), t.render(this.scene, this.camera), t.setRenderTarget(e), this.clear && t.clear(), t.render(this.scene, this.camera), r.buffers.color.setLocked(!1), r.buffers.depth.setLocked(!1), r.buffers.color.setMask(!0), r.buffers.depth.setMask(!0), r.buffers.stencil.setLocked(!1), r.buffers.stencil.setFunc(o.EQUAL, 1, 4294967295), r.buffers.stencil.setOp(o.KEEP, o.KEEP, o.KEEP), r.buffers.stencil.setLocked(!0)
            }
        },
        If = class extends _n {
            constructor() {
                super(), this.needsSwap = !1
            }
            render(t) {
                t.state.buffers.stencil.setLocked(!1), t.state.buffers.stencil.setTest(!1)
            }
        };
    var Vf = class {
        constructor(t, e) {
            if (this.renderer = t, this._pixelRatio = t.getPixelRatio(), e === void 0) {
                let n = t.getSize(new at);
                this._width = n.width, this._height = n.height, e = new Fe(this._width * this._pixelRatio, this._height * this._pixelRatio, {
                    type: hn
                }), e.texture.name = "EffectComposer.rt1"
            } else this._width = e.width, this._height = e.height;
            this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2, this.renderToScreen = !0, this.passes = [], this.copyPass = new Df(Wr), this.copyPass.material.blending = zn, this.clock = new Ys
        }
        swapBuffers() {
            let t = this.readBuffer;
            this.readBuffer = this.writeBuffer, this.writeBuffer = t
        }
        addPass(t) {
            this.passes.push(t), t.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio)
        }
        insertPass(t, e) {
            this.passes.splice(e, 0, t), t.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio)
        }
        removePass(t) {
            let e = this.passes.indexOf(t);
            e !== -1 && this.passes.splice(e, 1)
        }
        isLastEnabledPass(t) {
            for (let e = t + 1; e < this.passes.length; e++)
                if (this.passes[e].enabled) return !1;
            return !0
        }
        render(t) {
            t === void 0 && (t = this.clock.getDelta());
            let e = this.renderer.getRenderTarget(),
                n = !1;
            for (let o = 0, r = this.passes.length; o < r; o++) {
                let s = this.passes[o];
                if (s.enabled !== !1) {
                    if (s.renderToScreen = this.renderToScreen && this.isLastEnabledPass(o), s.render(this.renderer, this.writeBuffer, this.readBuffer, t, n), s.needsSwap) {
                        if (n) {
                            let a = this.renderer.getContext(),
                                p = this.renderer.state.buffers.stencil;
                            p.setFunc(a.NOTEQUAL, 1, 4294967295), this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, t), p.setFunc(a.EQUAL, 1, 4294967295)
                        }
                        this.swapBuffers()
                    }
                    ra !== void 0 && (s instanceof ra ? n = !0 : s instanceof If && (n = !1))
                }
            }
            this.renderer.setRenderTarget(e)
        }
        reset(t) {
            if (t === void 0) {
                let e = this.renderer.getSize(new at);
                this._pixelRatio = this.renderer.getPixelRatio(), this._width = e.width, this._height = e.height, t = this.renderTarget1.clone(), t.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio)
            }
            this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.renderTarget1 = t, this.renderTarget2 = t.clone(), this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2
        }
        setSize(t, e) {
            this._width = t, this._height = e;
            let n = this._width * this._pixelRatio,
                o = this._height * this._pixelRatio;
            this.renderTarget1.setSize(n, o), this.renderTarget2.setSize(n, o);
            for (let r = 0; r < this.passes.length; r++) this.passes[r].setSize(n, o)
        }
        setPixelRatio(t) {
            this._pixelRatio = t, this.setSize(this._width, this._height)
        }
        dispose() {
            this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.copyPass.dispose()
        }
    };
    var Nf = class extends _n {
        constructor(t, e, n = null, o = null, r = null) {
            super(), this.scene = t, this.camera = e, this.overrideMaterial = n, this.clearColor = o, this.clearAlpha = r, this.clear = !0, this.clearDepth = !1, this.needsSwap = !1, this._oldClearColor = new yt
        }
        render(t, e, n) {
            let o = t.autoClear;
            t.autoClear = !1;
            let r, s;
            this.overrideMaterial !== null && (s = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (t.getClearColor(this._oldClearColor), t.setClearColor(this.clearColor, t.getClearAlpha())), this.clearAlpha !== null && (r = t.getClearAlpha(), t.setClearAlpha(this.clearAlpha)), this.clearDepth == !0 && t.clearDepth(), t.setRenderTarget(this.renderToScreen ? null : n), this.clear === !0 && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), t.render(this.scene, this.camera), this.clearColor !== null && t.setClearColor(this._oldClearColor), this.clearAlpha !== null && t.setClearAlpha(r), this.overrideMaterial !== null && (this.scene.overrideMaterial = s), t.autoClear = o
        }
    };
    var W2 = {
        name: "LuminosityHighPassShader",
        uniforms: {
            tDiffuse: {
                value: null
            },
            luminosityThreshold: {
                value: 1
            },
            smoothWidth: {
                value: 1
            },
            defaultColor: {
                value: new yt(0)
            },
            defaultOpacity: {
                value: 0
            }
        },
        vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
        fragmentShader: `

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`
    };
    var Gr = class i extends _n {
        constructor(t, e = 1, n, o) {
            super(), this.strength = e, this.radius = n, this.threshold = o, this.resolution = t !== void 0 ? new at(t.x, t.y) : new at(256, 256), this.clearColor = new yt(0, 0, 0), this.needsSwap = !1, this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
            let r = Math.round(this.resolution.x / 2),
                s = Math.round(this.resolution.y / 2);
            this.renderTargetBright = new Fe(r, s, {
                type: hn
            }), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = !1;
            for (let u = 0; u < this.nMips; u++) {
                let l = new Fe(r, s, {
                    type: hn
                });
                l.texture.name = "UnrealBloomPass.h" + u, l.texture.generateMipmaps = !1, this.renderTargetsHorizontal.push(l);
                let c = new Fe(r, s, {
                    type: hn
                });
                c.texture.name = "UnrealBloomPass.v" + u, c.texture.generateMipmaps = !1, this.renderTargetsVertical.push(c), r = Math.round(r / 2), s = Math.round(s / 2)
            }
            let a = W2;
            this.highPassUniforms = Vi.clone(a.uniforms), this.highPassUniforms.luminosityThreshold.value = o, this.highPassUniforms.smoothWidth.value = .01, this.materialHighPassFilter = new we({
                uniforms: this.highPassUniforms,
                vertexShader: a.vertexShader,
                fragmentShader: a.fragmentShader
            }), this.separableBlurMaterials = [];
            let p = [3, 5, 7, 9, 11];
            r = Math.round(this.resolution.x / 2), s = Math.round(this.resolution.y / 2);
            for (let u = 0; u < this.nMips; u++) this.separableBlurMaterials.push(this._getSeparableBlurMaterial(p[u])), this.separableBlurMaterials[u].uniforms.invSize.value = new at(1 / r, 1 / s), r = Math.round(r / 2), s = Math.round(s / 2);
            this.compositeMaterial = this._getCompositeMaterial(this.nMips), this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture, this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture, this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture, this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture, this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture, this.compositeMaterial.uniforms.bloomStrength.value = e, this.compositeMaterial.uniforms.bloomRadius.value = .1;
            let f = [1, .8, .6, .4, .2];
            this.compositeMaterial.uniforms.bloomFactors.value = f, this.bloomTintColors = [new D(1, 1, 1), new D(1, 1, 1), new D(1, 1, 1), new D(1, 1, 1), new D(1, 1, 1)], this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, this.copyUniforms = Vi.clone(Wr.uniforms), this.blendMaterial = new we({
                uniforms: this.copyUniforms,
                vertexShader: Wr.vertexShader,
                fragmentShader: Wr.fragmentShader,
                blending: $n,
                depthTest: !1,
                depthWrite: !1,
                transparent: !0
            }), this._oldClearColor = new yt, this._oldClearAlpha = 1, this._basic = new Ae, this._fsQuad = new Ki(null)
        }
        dispose() {
            for (let t = 0; t < this.renderTargetsHorizontal.length; t++) this.renderTargetsHorizontal[t].dispose();
            for (let t = 0; t < this.renderTargetsVertical.length; t++) this.renderTargetsVertical[t].dispose();
            this.renderTargetBright.dispose();
            for (let t = 0; t < this.separableBlurMaterials.length; t++) this.separableBlurMaterials[t].dispose();
            this.compositeMaterial.dispose(), this.blendMaterial.dispose(), this._basic.dispose(), this._fsQuad.dispose()
        }
        setSize(t, e) {
            let n = Math.round(t / 2),
                o = Math.round(e / 2);
            this.renderTargetBright.setSize(n, o);
            for (let r = 0; r < this.nMips; r++) this.renderTargetsHorizontal[r].setSize(n, o), this.renderTargetsVertical[r].setSize(n, o), this.separableBlurMaterials[r].uniforms.invSize.value = new at(1 / n, 1 / o), n = Math.round(n / 2), o = Math.round(o / 2)
        }
        render(t, e, n, o, r) {
            t.getClearColor(this._oldClearColor), this._oldClearAlpha = t.getClearAlpha();
            let s = t.autoClear;
            t.autoClear = !1, t.setClearColor(this.clearColor, 0), r && t.state.buffers.stencil.setTest(!1), this.renderToScreen && (this._fsQuad.material = this._basic, this._basic.map = n.texture, t.setRenderTarget(null), t.clear(), this._fsQuad.render(t)), this.highPassUniforms.tDiffuse.value = n.texture, this.highPassUniforms.luminosityThreshold.value = this.threshold, this._fsQuad.material = this.materialHighPassFilter, t.setRenderTarget(this.renderTargetBright), t.clear(), this._fsQuad.render(t);
            let a = this.renderTargetBright;
            for (let p = 0; p < this.nMips; p++) this._fsQuad.material = this.separableBlurMaterials[p], this.separableBlurMaterials[p].uniforms.colorTexture.value = a.texture, this.separableBlurMaterials[p].uniforms.direction.value = i.BlurDirectionX, t.setRenderTarget(this.renderTargetsHorizontal[p]), t.clear(), this._fsQuad.render(t), this.separableBlurMaterials[p].uniforms.colorTexture.value = this.renderTargetsHorizontal[p].texture, this.separableBlurMaterials[p].uniforms.direction.value = i.BlurDirectionY, t.setRenderTarget(this.renderTargetsVertical[p]), t.clear(), this._fsQuad.render(t), a = this.renderTargetsVertical[p];
            this._fsQuad.material = this.compositeMaterial, this.compositeMaterial.uniforms.bloomStrength.value = this.strength, this.compositeMaterial.uniforms.bloomRadius.value = this.radius, this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, t.setRenderTarget(this.renderTargetsHorizontal[0]), t.clear(), this._fsQuad.render(t), this._fsQuad.material = this.blendMaterial, this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture, r && t.state.buffers.stencil.setTest(!0), this.renderToScreen ? (t.setRenderTarget(null), this._fsQuad.render(t)) : (t.setRenderTarget(n), this._fsQuad.render(t)), t.setClearColor(this._oldClearColor, this._oldClearAlpha), t.autoClear = s
        }
        _getSeparableBlurMaterial(t) {
            let e = [];
            for (let n = 0; n < t; n++) e.push(.39894 * Math.exp(-.5 * n * n / (t * t)) / t);
            return new we({
                defines: {
                    KERNEL_RADIUS: t
                },
                uniforms: {
                    colorTexture: {
                        value: null
                    },
                    invSize: {
                        value: new at(.5, .5)
                    },
                    direction: {
                        value: new at(.5, .5)
                    },
                    gaussianCoefficients: {
                        value: e
                    }
                },
                vertexShader: `varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,
                fragmentShader: `#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`
            })
        }
        _getCompositeMaterial(t) {
            return new we({
                defines: {
                    NUM_MIPS: t
                },
                uniforms: {
                    blurTexture1: {
                        value: null
                    },
                    blurTexture2: {
                        value: null
                    },
                    blurTexture3: {
                        value: null
                    },
                    blurTexture4: {
                        value: null
                    },
                    blurTexture5: {
                        value: null
                    },
                    bloomStrength: {
                        value: 1
                    },
                    bloomFactors: {
                        value: null
                    },
                    bloomTintColors: {
                        value: null
                    },
                    bloomRadius: {
                        value: 0
                    }
                },
                vertexShader: `varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,
                fragmentShader: `varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`
            })
        }
    };
    Gr.BlurDirectionX = new at(1, 0);
    Gr.BlurDirectionY = new at(0, 1);
    var sa = {
        name: "OutputShader",
        uniforms: {
            tDiffuse: {
                value: null
            },
            toneMappingExposure: {
                value: 1
            }
        },
        vertexShader: `
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
        fragmentShader: `

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`
    };
    var Uf = class extends _n {
        constructor() {
            super(), this.uniforms = Vi.clone(sa.uniforms), this.material = new zs({
                name: sa.name,
                uniforms: this.uniforms,
                vertexShader: sa.vertexShader,
                fragmentShader: sa.fragmentShader
            }), this._fsQuad = new Ki(this.material), this._outputColorSpace = null, this._toneMapping = null
        }
        render(t, e, n) {
            this.uniforms.tDiffuse.value = n.texture, this.uniforms.toneMappingExposure.value = t.toneMappingExposure, (this._outputColorSpace !== t.outputColorSpace || this._toneMapping !== t.toneMapping) && (this._outputColorSpace = t.outputColorSpace, this._toneMapping = t.toneMapping, this.material.defines = {}, jt.getTransfer(this._outputColorSpace) === fe && (this.material.defines.SRGB_TRANSFER = ""), this._toneMapping === Sp ? this.material.defines.LINEAR_TONE_MAPPING = "" : this._toneMapping === Mp ? this.material.defines.REINHARD_TONE_MAPPING = "" : this._toneMapping === Dp ? this.material.defines.CINEON_TONE_MAPPING = "" : this._toneMapping === Nr ? this.material.defines.ACES_FILMIC_TONE_MAPPING = "" : this._toneMapping === Vp ? this.material.defines.AGX_TONE_MAPPING = "" : this._toneMapping === Np ? this.material.defines.NEUTRAL_TONE_MAPPING = "" : this._toneMapping === Ip && (this.material.defines.CUSTOM_TONE_MAPPING = ""), this.material.needsUpdate = !0), this.renderToScreen === !0 ? (t.setRenderTarget(null), this._fsQuad.render(t)) : (t.setRenderTarget(e), this.clear && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), this._fsQuad.render(t))
        }
        dispose() {
            this.material.dispose(), this._fsQuad.dispose()
        }
    };

    function An(i, t = !1) {
        let e = i[0].index !== null,
            n = new Set(Object.keys(i[0].attributes)),
            o = new Set(Object.keys(i[0].morphAttributes)),
            r = {},
            s = {},
            a = i[0].morphTargetsRelative,
            p = new xe,
            f = 0;
        for (let u = 0; u < i.length; ++u) {
            let l = i[u],
                c = 0;
            if (e !== (l.index !== null)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."), null;
            for (let h in l.attributes) {
                if (!n.has(h)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + '. All geometries must have compatible attributes; make sure "' + h + '" attribute exists among all geometries, or in none of them.'), null;
                r[h] === void 0 && (r[h] = []), r[h].push(l.attributes[h]), c++
            }
            if (c !== n.size) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". Make sure all geometries have the same number of attributes."), null;
            if (a !== l.morphTargetsRelative) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". .morphTargetsRelative must be consistent throughout all geometries."), null;
            for (let h in l.morphAttributes) {
                if (!o.has(h)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ".  .morphAttributes must be consistent throughout all geometries."), null;
                s[h] === void 0 && (s[h] = []), s[h].push(l.morphAttributes[h])
            }
            if (t) {
                let h;
                if (e) h = l.index.count;
                else if (l.attributes.position !== void 0) h = l.attributes.position.count;
                else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". The geometry must have either an index or a position attribute"), null;
                p.addGroup(f, h, u), f += h
            }
        }
        if (e) {
            let u = 0,
                l = [];
            for (let c = 0; c < i.length; ++c) {
                let h = i[c].index;
                for (let y = 0; y < h.count; ++y) l.push(h.getX(y) + u);
                u += i[c].attributes.position.count
            }
            p.setIndex(l)
        }
        for (let u in r) {
            let l = G2(r[u]);
            if (!l) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + u + " attribute."), null;
            p.setAttribute(u, l)
        }
        for (let u in s) {
            let l = s[u][0].length;
            if (l === 0) break;
            p.morphAttributes = p.morphAttributes || {}, p.morphAttributes[u] = [];
            for (let c = 0; c < l; ++c) {
                let h = [];
                for (let g = 0; g < s[u].length; ++g) h.push(s[u][g][c]);
                let y = G2(h);
                if (!y) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + u + " morphAttribute."), null;
                p.morphAttributes[u].push(y)
            }
        }
        return p
    }

    function G2(i) {
        let t, e, n, o = -1,
            r = 0;
        for (let f = 0; f < i.length; ++f) {
            let u = i[f];
            if (t === void 0 && (t = u.array.constructor), t !== u.array.constructor) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."), null;
            if (e === void 0 && (e = u.itemSize), e !== u.itemSize) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."), null;
            if (n === void 0 && (n = u.normalized), n !== u.normalized) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."), null;
            if (o === -1 && (o = u.gpuType), o !== u.gpuType) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."), null;
            r += u.count * e
        }
        let s = new t(r),
            a = new le(s, e, n),
            p = 0;
        for (let f = 0; f < i.length; ++f) {
            let u = i[f];
            if (u.isInterleavedBufferAttribute) {
                let l = p / e;
                for (let c = 0, h = u.count; c < h; c++)
                    for (let y = 0; y < e; y++) {
                        let g = u.getComponent(c, y);
                        a.setComponent(c + l, y, g)
                    }
            } else s.set(u.array, p);
            p += u.count * e
        }
        return o !== void 0 && (a.gpuType = o), a
    }

    function Il(i, t) {
        if (t === ol) return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."), i;
        if (t === kr || t === ia) {
            let e = i.getIndex();
            if (e === null) {
                let s = [],
                    a = i.getAttribute("position");
                if (a !== void 0) {
                    for (let p = 0; p < a.count; p++) s.push(p);
                    i.setIndex(s), e = i.getIndex()
                } else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."), i
            }
            let n = e.count - 2,
                o = [];
            if (t === kr)
                for (let s = 1; s <= n; s++) o.push(e.getX(0)), o.push(e.getX(s)), o.push(e.getX(s + 1));
            else
                for (let s = 0; s < n; s++) s % 2 === 0 ? (o.push(e.getX(s)), o.push(e.getX(s + 1)), o.push(e.getX(s + 2))) : (o.push(e.getX(s + 2)), o.push(e.getX(s + 1)), o.push(e.getX(s)));
            o.length / 3 !== n && console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");
            let r = i.clone();
            return r.setIndex(o), r.clearGroups(), r
        } else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", t), i
    }
    var Of = class extends si {
        constructor(t) {
            super(t), this.dracoLoader = null, this.ktx2Loader = null, this.meshoptDecoder = null, this.pluginCallbacks = [], this.register(function(e) {
                return new $l(e)
            }), this.register(function(e) {
                return new Wl(e)
            }), this.register(function(e) {
                return new Kl(e)
            }), this.register(function(e) {
                return new tc(e)
            }), this.register(function(e) {
                return new ec(e)
            }), this.register(function(e) {
                return new Zl(e)
            }), this.register(function(e) {
                return new ql(e)
            }), this.register(function(e) {
                return new Ql(e)
            }), this.register(function(e) {
                return new Xl(e)
            }), this.register(function(e) {
                return new zl(e)
            }), this.register(function(e) {
                return new Yl(e)
            }), this.register(function(e) {
                return new Gl(e)
            }), this.register(function(e) {
                return new Jl(e)
            }), this.register(function(e) {
                return new jl(e)
            }), this.register(function(e) {
                return new Hl(e)
            }), this.register(function(e) {
                return new nc(e)
            }), this.register(function(e) {
                return new ic(e)
            })
        }
        load(t, e, n, o) {
            let r = this,
                s;
            if (this.resourcePath !== "") s = this.resourcePath;
            else if (this.path !== "") {
                let f = Mi.extractUrlBase(t);
                s = Mi.resolveURL(f, this.path)
            } else s = Mi.extractUrlBase(t);
            this.manager.itemStart(t);
            let a = function(f) {
                    o ? o(f) : console.error(f), r.manager.itemError(t), r.manager.itemEnd(t)
                },
                p = new Vr(this.manager);
            p.setPath(this.path), p.setResponseType("arraybuffer"), p.setRequestHeader(this.requestHeader), p.setWithCredentials(this.withCredentials), p.load(t, function(f) {
                try {
                    r.parse(f, s, function(u) {
                        e(u), r.manager.itemEnd(t)
                    }, a)
                } catch (u) {
                    a(u)
                }
            }, n, a)
        }
        setDRACOLoader(t) {
            return this.dracoLoader = t, this
        }
        setKTX2Loader(t) {
            return this.ktx2Loader = t, this
        }
        setMeshoptDecoder(t) {
            return this.meshoptDecoder = t, this
        }
        register(t) {
            return this.pluginCallbacks.indexOf(t) === -1 && this.pluginCallbacks.push(t), this
        }
        unregister(t) {
            return this.pluginCallbacks.indexOf(t) !== -1 && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t), 1), this
        }
        parse(t, e, n, o) {
            let r, s = {},
                a = {},
                p = new TextDecoder;
            if (typeof t == "string") r = JSON.parse(t);
            else if (t instanceof ArrayBuffer)
                if (p.decode(new Uint8Array(t, 0, 4)) === tm) {
                    try {
                        s[Kt.KHR_BINARY_GLTF] = new oc(t)
                    } catch (l) {
                        o && o(l);
                        return
                    }
                    r = JSON.parse(s[Kt.KHR_BINARY_GLTF].content)
                } else r = JSON.parse(p.decode(t));
            else r = t;
            if (r.asset === void 0 || r.asset.version[0] < 2) {
                o && o(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
                return
            }
            let f = new lc(r, {
                path: e || this.resourcePath || "",
                crossOrigin: this.crossOrigin,
                requestHeader: this.requestHeader,
                manager: this.manager,
                ktx2Loader: this.ktx2Loader,
                meshoptDecoder: this.meshoptDecoder
            });
            f.fileLoader.setRequestHeader(this.requestHeader);
            for (let u = 0; u < this.pluginCallbacks.length; u++) {
                let l = this.pluginCallbacks[u](f);
                l.name || console.error("THREE.GLTFLoader: Invalid plugin found: missing name"), a[l.name] = l, s[l.name] = !0
            }
            if (r.extensionsUsed)
                for (let u = 0; u < r.extensionsUsed.length; ++u) {
                    let l = r.extensionsUsed[u],
                        c = r.extensionsRequired || [];
                    switch (l) {
                        case Kt.KHR_MATERIALS_UNLIT:
                            s[l] = new Fl;
                            break;
                        case Kt.KHR_DRACO_MESH_COMPRESSION:
                            s[l] = new rc(r, this.dracoLoader);
                            break;
                        case Kt.KHR_TEXTURE_TRANSFORM:
                            s[l] = new sc;
                            break;
                        case Kt.KHR_MESH_QUANTIZATION:
                            s[l] = new ac;
                            break;
                        default:
                            c.indexOf(l) >= 0 && a[l] === void 0 && console.warn('THREE.GLTFLoader: Unknown extension "' + l + '".')
                    }
                }
            f.setExtensions(s), f.setPlugins(a), f.parse(n, o)
        }
        parseAsync(t, e) {
            let n = this;
            return new Promise(function(o, r) {
                n.parse(t, e, o, r)
            })
        }
    };

    function X4() {
        let i = {};
        return {
            get: function(t) {
                return i[t]
            },
            add: function(t, e) {
                i[t] = e
            },
            remove: function(t) {
                delete i[t]
            },
            removeAll: function() {
                i = {}
            }
        }
    }
    var Kt = {
            KHR_BINARY_GLTF: "KHR_binary_glTF",
            KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
            KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
            KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
            KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
            KHR_MATERIALS_IOR: "KHR_materials_ior",
            KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
            KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
            KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
            KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
            KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
            KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
            KHR_MATERIALS_VOLUME: "KHR_materials_volume",
            KHR_TEXTURE_BASISU: "KHR_texture_basisu",
            KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
            KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
            KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
            EXT_MATERIALS_BUMP: "EXT_materials_bump",
            EXT_TEXTURE_WEBP: "EXT_texture_webp",
            EXT_TEXTURE_AVIF: "EXT_texture_avif",
            EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
            EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing"
        },
        Hl = class {
            constructor(t) {
                this.parser = t, this.name = Kt.KHR_LIGHTS_PUNCTUAL, this.cache = {
                    refs: {},
                    uses: {}
                }
            }
            _markDefs() {
                let t = this.parser,
                    e = this.parser.json.nodes || [];
                for (let n = 0, o = e.length; n < o; n++) {
                    let r = e[n];
                    r.extensions && r.extensions[this.name] && r.extensions[this.name].light !== void 0 && t._addNodeRef(this.cache, r.extensions[this.name].light)
                }
            }
            _loadLight(t) {
                let e = this.parser,
                    n = "light:" + t,
                    o = e.cache.get(n);
                if (o) return o;
                let r = e.json,
                    p = ((r.extensions && r.extensions[this.name] || {}).lights || [])[t],
                    f, u = new yt(16777215);
                p.color !== void 0 && u.setRGB(p.color[0], p.color[1], p.color[2], Ge);
                let l = p.range !== void 0 ? p.range : 0;
                switch (p.type) {
                    case "directional":
                        f = new No(u), f.target.position.set(0, 0, -1), f.add(f.target);
                        break;
                    case "point":
                        f = new ji(u), f.distance = l;
                        break;
                    case "spot":
                        f = new Qs(u), f.distance = l, p.spot = p.spot || {}, p.spot.innerConeAngle = p.spot.innerConeAngle !== void 0 ? p.spot.innerConeAngle : 0, p.spot.outerConeAngle = p.spot.outerConeAngle !== void 0 ? p.spot.outerConeAngle : Math.PI / 4, f.angle = p.spot.outerConeAngle, f.penumbra = 1 - p.spot.innerConeAngle / p.spot.outerConeAngle, f.target.position.set(0, 0, -1), f.add(f.target);
                        break;
                    default:
                        throw new Error("THREE.GLTFLoader: Unexpected light type: " + p.type)
                }
                return f.position.set(0, 0, 0), li(f, p), p.intensity !== void 0 && (f.intensity = p.intensity), f.name = e.createUniqueName(p.name || "light_" + t), o = Promise.resolve(f), e.cache.add(n, o), o
            }
            getDependency(t, e) {
                if (t === "light") return this._loadLight(e)
            }
            createNodeAttachment(t) {
                let e = this,
                    n = this.parser,
                    r = n.json.nodes[t],
                    a = (r.extensions && r.extensions[this.name] || {}).light;
                return a === void 0 ? null : this._loadLight(a).then(function(p) {
                    return n._getNodeRef(e.cache, a, p)
                })
            }
        },
        Fl = class {
            constructor() {
                this.name = Kt.KHR_MATERIALS_UNLIT
            }
            getMaterialType() {
                return Ae
            }
            extendParams(t, e, n) {
                let o = [];
                t.color = new yt(1, 1, 1), t.opacity = 1;
                let r = e.pbrMetallicRoughness;
                if (r) {
                    if (Array.isArray(r.baseColorFactor)) {
                        let s = r.baseColorFactor;
                        t.color.setRGB(s[0], s[1], s[2], Ge), t.opacity = s[3]
                    }
                    r.baseColorTexture !== void 0 && o.push(n.assignTexture(t, "map", r.baseColorTexture, Ue))
                }
                return Promise.all(o)
            }
        },
        zl = class {
            constructor(t) {
                this.parser = t, this.name = Kt.KHR_MATERIALS_EMISSIVE_STRENGTH
            }
            extendMaterialParams(t, e) {
                let o = this.parser.json.materials[t];
                if (!o.extensions || !o.extensions[this.name]) return Promise.resolve();
                let r = o.extensions[this.name].emissiveStrength;
                return r !== void 0 && (e.emissiveIntensity = r), Promise.resolve()
            }
        },
        $l = class {
            constructor(t) {
                this.parser = t, this.name = Kt.KHR_MATERIALS_CLEARCOAT
            }
            getMaterialType(t) {
                let n = this.parser.json.materials[t];
                return !n.extensions || !n.extensions[this.name] ? null : ln
            }
            extendMaterialParams(t, e) {
                let n = this.parser,
                    o = n.json.materials[t];
                if (!o.extensions || !o.extensions[this.name]) return Promise.resolve();
                let r = [],
                    s = o.extensions[this.name];
                if (s.clearcoatFactor !== void 0 && (e.clearcoat = s.clearcoatFactor), s.clearcoatTexture !== void 0 && r.push(n.assignTexture(e, "clearcoatMap", s.clearcoatTexture)), s.clearcoatRoughnessFactor !== void 0 && (e.clearcoatRoughness = s.clearcoatRoughnessFactor), s.clearcoatRoughnessTexture !== void 0 && r.push(n.assignTexture(e, "clearcoatRoughnessMap", s.clearcoatRoughnessTexture)), s.clearcoatNormalTexture !== void 0 && (r.push(n.assignTexture(e, "clearcoatNormalMap", s.clearcoatNormalTexture)), s.clearcoatNormalTexture.scale !== void 0)) {
                    let a = s.clearcoatNormalTexture.scale;
                    e.clearcoatNormalScale = new at(a, a)
                }
                return Promise.all(r)
            }
        },
        Wl = class {
            constructor(t) {
                this.parser = t, this.name = Kt.KHR_MATERIALS_DISPERSION
            }
            getMaterialType(t) {
                let n = this.parser.json.materials[t];
                return !n.extensions || !n.extensions[this.name] ? null : ln
            }
            extendMaterialParams(t, e) {
                let o = this.parser.json.materials[t];
                if (!o.extensions || !o.extensions[this.name]) return Promise.resolve();
                let r = o.extensions[this.name];
                return e.dispersion = r.dispersion !== void 0 ? r.dispersion : 0, Promise.resolve()
            }
        },
        Gl = class {
            constructor(t) {
                this.parser = t, this.name = Kt.KHR_MATERIALS_IRIDESCENCE
            }
            getMaterialType(t) {
                let n = this.parser.json.materials[t];
                return !n.extensions || !n.extensions[this.name] ? null : ln
            }
            extendMaterialParams(t, e) {
                let n = this.parser,
                    o = n.json.materials[t];
                if (!o.extensions || !o.extensions[this.name]) return Promise.resolve();
                let r = [],
                    s = o.extensions[this.name];
                return s.iridescenceFactor !== void 0 && (e.iridescence = s.iridescenceFactor), s.iridescenceTexture !== void 0 && r.push(n.assignTexture(e, "iridescenceMap", s.iridescenceTexture)), s.iridescenceIor !== void 0 && (e.iridescenceIOR = s.iridescenceIor), e.iridescenceThicknessRange === void 0 && (e.iridescenceThicknessRange = [100, 400]), s.iridescenceThicknessMinimum !== void 0 && (e.iridescenceThicknessRange[0] = s.iridescenceThicknessMinimum), s.iridescenceThicknessMaximum !== void 0 && (e.iridescenceThicknessRange[1] = s.iridescenceThicknessMaximum), s.iridescenceThicknessTexture !== void 0 && r.push(n.assignTexture(e, "iridescenceThicknessMap", s.iridescenceThicknessTexture)), Promise.all(r)
            }
        },
        Zl = class {
            constructor(t) {
                this.parser = t, this.name = Kt.KHR_MATERIALS_SHEEN
            }
            getMaterialType(t) {
                let n = this.parser.json.materials[t];
                return !n.extensions || !n.extensions[this.name] ? null : ln
            }
            extendMaterialParams(t, e) {
                let n = this.parser,
                    o = n.json.materials[t];
                if (!o.extensions || !o.extensions[this.name]) return Promise.resolve();
                let r = [];
                e.sheenColor = new yt(0, 0, 0), e.sheenRoughness = 0, e.sheen = 1;
                let s = o.extensions[this.name];
                if (s.sheenColorFactor !== void 0) {
                    let a = s.sheenColorFactor;
                    e.sheenColor.setRGB(a[0], a[1], a[2], Ge)
                }
                return s.sheenRoughnessFactor !== void 0 && (e.sheenRoughness = s.sheenRoughnessFactor), s.sheenColorTexture !== void 0 && r.push(n.assignTexture(e, "sheenColorMap", s.sheenColorTexture, Ue)), s.sheenRoughnessTexture !== void 0 && r.push(n.assignTexture(e, "sheenRoughnessMap", s.sheenRoughnessTexture)), Promise.all(r)
            }
        },
        ql = class {
            constructor(t) {
                this.parser = t, this.name = Kt.KHR_MATERIALS_TRANSMISSION
            }
            getMaterialType(t) {
                let n = this.parser.json.materials[t];
                return !n.extensions || !n.extensions[this.name] ? null : ln
            }
            extendMaterialParams(t, e) {
                let n = this.parser,
                    o = n.json.materials[t];
                if (!o.extensions || !o.extensions[this.name]) return Promise.resolve();
                let r = [],
                    s = o.extensions[this.name];
                return s.transmissionFactor !== void 0 && (e.transmission = s.transmissionFactor), s.transmissionTexture !== void 0 && r.push(n.assignTexture(e, "transmissionMap", s.transmissionTexture)), Promise.all(r)
            }
        },
        Ql = class {
            constructor(t) {
                this.parser = t, this.name = Kt.KHR_MATERIALS_VOLUME
            }
            getMaterialType(t) {
                let n = this.parser.json.materials[t];
                return !n.extensions || !n.extensions[this.name] ? null : ln
            }
            extendMaterialParams(t, e) {
                let n = this.parser,
                    o = n.json.materials[t];
                if (!o.extensions || !o.extensions[this.name]) return Promise.resolve();
                let r = [],
                    s = o.extensions[this.name];
                e.thickness = s.thicknessFactor !== void 0 ? s.thicknessFactor : 0, s.thicknessTexture !== void 0 && r.push(n.assignTexture(e, "thicknessMap", s.thicknessTexture)), e.attenuationDistance = s.attenuationDistance || 1 / 0;
                let a = s.attenuationColor || [1, 1, 1];
                return e.attenuationColor = new yt().setRGB(a[0], a[1], a[2], Ge), Promise.all(r)
            }
        },
        Xl = class {
            constructor(t) {
                this.parser = t, this.name = Kt.KHR_MATERIALS_IOR
            }
            getMaterialType(t) {
                let n = this.parser.json.materials[t];
                return !n.extensions || !n.extensions[this.name] ? null : ln
            }
            extendMaterialParams(t, e) {
                let o = this.parser.json.materials[t];
                if (!o.extensions || !o.extensions[this.name]) return Promise.resolve();
                let r = o.extensions[this.name];
                return e.ior = r.ior !== void 0 ? r.ior : 1.5, Promise.resolve()
            }
        },
        Yl = class {
            constructor(t) {
                this.parser = t, this.name = Kt.KHR_MATERIALS_SPECULAR
            }
            getMaterialType(t) {
                let n = this.parser.json.materials[t];
                return !n.extensions || !n.extensions[this.name] ? null : ln
            }
            extendMaterialParams(t, e) {
                let n = this.parser,
                    o = n.json.materials[t];
                if (!o.extensions || !o.extensions[this.name]) return Promise.resolve();
                let r = [],
                    s = o.extensions[this.name];
                e.specularIntensity = s.specularFactor !== void 0 ? s.specularFactor : 1, s.specularTexture !== void 0 && r.push(n.assignTexture(e, "specularIntensityMap", s.specularTexture));
                let a = s.specularColorFactor || [1, 1, 1];
                return e.specularColor = new yt().setRGB(a[0], a[1], a[2], Ge), s.specularColorTexture !== void 0 && r.push(n.assignTexture(e, "specularColorMap", s.specularColorTexture, Ue)), Promise.all(r)
            }
        },
        jl = class {
            constructor(t) {
                this.parser = t, this.name = Kt.EXT_MATERIALS_BUMP
            }
            getMaterialType(t) {
                let n = this.parser.json.materials[t];
                return !n.extensions || !n.extensions[this.name] ? null : ln
            }
            extendMaterialParams(t, e) {
                let n = this.parser,
                    o = n.json.materials[t];
                if (!o.extensions || !o.extensions[this.name]) return Promise.resolve();
                let r = [],
                    s = o.extensions[this.name];
                return e.bumpScale = s.bumpFactor !== void 0 ? s.bumpFactor : 1, s.bumpTexture !== void 0 && r.push(n.assignTexture(e, "bumpMap", s.bumpTexture)), Promise.all(r)
            }
        },
        Jl = class {
            constructor(t) {
                this.parser = t, this.name = Kt.KHR_MATERIALS_ANISOTROPY
            }
            getMaterialType(t) {
                let n = this.parser.json.materials[t];
                return !n.extensions || !n.extensions[this.name] ? null : ln
            }
            extendMaterialParams(t, e) {
                let n = this.parser,
                    o = n.json.materials[t];
                if (!o.extensions || !o.extensions[this.name]) return Promise.resolve();
                let r = [],
                    s = o.extensions[this.name];
                return s.anisotropyStrength !== void 0 && (e.anisotropy = s.anisotropyStrength), s.anisotropyRotation !== void 0 && (e.anisotropyRotation = s.anisotropyRotation), s.anisotropyTexture !== void 0 && r.push(n.assignTexture(e, "anisotropyMap", s.anisotropyTexture)), Promise.all(r)
            }
        },
        Kl = class {
            constructor(t) {
                this.parser = t, this.name = Kt.KHR_TEXTURE_BASISU
            }
            loadTexture(t) {
                let e = this.parser,
                    n = e.json,
                    o = n.textures[t];
                if (!o.extensions || !o.extensions[this.name]) return null;
                let r = o.extensions[this.name],
                    s = e.options.ktx2Loader;
                if (!s) {
                    if (n.extensionsRequired && n.extensionsRequired.indexOf(this.name) >= 0) throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
                    return null
                }
                return e.loadTextureImage(t, r.source, s)
            }
        },
        tc = class {
            constructor(t) {
                this.parser = t, this.name = Kt.EXT_TEXTURE_WEBP
            }
            loadTexture(t) {
                let e = this.name,
                    n = this.parser,
                    o = n.json,
                    r = o.textures[t];
                if (!r.extensions || !r.extensions[e]) return null;
                let s = r.extensions[e],
                    a = o.images[s.source],
                    p = n.textureLoader;
                if (a.uri) {
                    let f = n.options.manager.getHandler(a.uri);
                    f !== null && (p = f)
                }
                return n.loadTextureImage(t, s.source, p)
            }
        },
        ec = class {
            constructor(t) {
                this.parser = t, this.name = Kt.EXT_TEXTURE_AVIF
            }
            loadTexture(t) {
                let e = this.name,
                    n = this.parser,
                    o = n.json,
                    r = o.textures[t];
                if (!r.extensions || !r.extensions[e]) return null;
                let s = r.extensions[e],
                    a = o.images[s.source],
                    p = n.textureLoader;
                if (a.uri) {
                    let f = n.options.manager.getHandler(a.uri);
                    f !== null && (p = f)
                }
                return n.loadTextureImage(t, s.source, p)
            }
        },
        nc = class {
            constructor(t) {
                this.name = Kt.EXT_MESHOPT_COMPRESSION, this.parser = t
            }
            loadBufferView(t) {
                let e = this.parser.json,
                    n = e.bufferViews[t];
                if (n.extensions && n.extensions[this.name]) {
                    let o = n.extensions[this.name],
                        r = this.parser.getDependency("buffer", o.buffer),
                        s = this.parser.options.meshoptDecoder;
                    if (!s || !s.supported) {
                        if (e.extensionsRequired && e.extensionsRequired.indexOf(this.name) >= 0) throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
                        return null
                    }
                    return r.then(function(a) {
                        let p = o.byteOffset || 0,
                            f = o.byteLength || 0,
                            u = o.count,
                            l = o.byteStride,
                            c = new Uint8Array(a, p, f);
                        return s.decodeGltfBufferAsync ? s.decodeGltfBufferAsync(u, l, c, o.mode, o.filter).then(function(h) {
                            return h.buffer
                        }) : s.ready.then(function() {
                            let h = new ArrayBuffer(u * l);
                            return s.decodeGltfBuffer(new Uint8Array(h), u, l, c, o.mode, o.filter), h
                        })
                    })
                } else return null
            }
        },
        ic = class {
            constructor(t) {
                this.name = Kt.EXT_MESH_GPU_INSTANCING, this.parser = t
            }
            createNodeMesh(t) {
                let e = this.parser.json,
                    n = e.nodes[t];
                if (!n.extensions || !n.extensions[this.name] || n.mesh === void 0) return null;
                let o = e.meshes[n.mesh];
                for (let f of o.primitives)
                    if (f.mode !== Vn.TRIANGLES && f.mode !== Vn.TRIANGLE_STRIP && f.mode !== Vn.TRIANGLE_FAN && f.mode !== void 0) return null;
                let s = n.extensions[this.name].attributes,
                    a = [],
                    p = {};
                for (let f in s) a.push(this.parser.getDependency("accessor", s[f]).then(u => (p[f] = u, p[f])));
                return a.length < 1 ? null : (a.push(this.parser.createNodeMesh(t)), Promise.all(a).then(f => {
                    let u = f.pop(),
                        l = u.isGroup ? u.children : [u],
                        c = f[0].count,
                        h = [];
                    for (let y of l) {
                        let g = new kt,
                            d = new D,
                            m = new ze,
                            x = new D(1, 1, 1),
                            E = new ti(y.geometry, y.material, c);
                        for (let b = 0; b < c; b++) p.TRANSLATION && d.fromBufferAttribute(p.TRANSLATION, b), p.ROTATION && m.fromBufferAttribute(p.ROTATION, b), p.SCALE && x.fromBufferAttribute(p.SCALE, b), E.setMatrixAt(b, g.compose(d, m, x));
                        for (let b in p)
                            if (b === "_COLOR_0") {
                                let S = p[b];
                                E.instanceColor = new Xi(S.array, S.itemSize, S.normalized)
                            } else b !== "TRANSLATION" && b !== "ROTATION" && b !== "SCALE" && y.geometry.setAttribute(b, p[b]);
                        be.prototype.copy.call(E, y), this.parser.assignFinalMaterial(E), h.push(E)
                    }
                    return u.isGroup ? (u.clear(), u.add(...h), u) : h[0]
                }))
            }
        },
        tm = "glTF",
        ua = 12,
        Y2 = {
            JSON: 1313821514,
            BIN: 5130562
        },
        oc = class {
            constructor(t) {
                this.name = Kt.KHR_BINARY_GLTF, this.content = null, this.body = null;
                let e = new DataView(t, 0, ua),
                    n = new TextDecoder;
                if (this.header = {
                        magic: n.decode(new Uint8Array(t.slice(0, 4))),
                        version: e.getUint32(4, !0),
                        length: e.getUint32(8, !0)
                    }, this.header.magic !== tm) throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
                if (this.header.version < 2) throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
                let o = this.header.length - ua,
                    r = new DataView(t, ua),
                    s = 0;
                for (; s < o;) {
                    let a = r.getUint32(s, !0);
                    s += 4;
                    let p = r.getUint32(s, !0);
                    if (s += 4, p === Y2.JSON) {
                        let f = new Uint8Array(t, ua + s, a);
                        this.content = n.decode(f)
                    } else if (p === Y2.BIN) {
                        let f = ua + s;
                        this.body = t.slice(f, f + a)
                    }
                    s += a
                }
                if (this.content === null) throw new Error("THREE.GLTFLoader: JSON content not found.")
            }
        },
        rc = class {
            constructor(t, e) {
                if (!e) throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
                this.name = Kt.KHR_DRACO_MESH_COMPRESSION, this.json = t, this.dracoLoader = e, this.dracoLoader.preload()
            }
            decodePrimitive(t, e) {
                let n = this.json,
                    o = this.dracoLoader,
                    r = t.extensions[this.name].bufferView,
                    s = t.extensions[this.name].attributes,
                    a = {},
                    p = {},
                    f = {};
                for (let u in s) {
                    let l = fc[u] || u.toLowerCase();
                    a[l] = s[u]
                }
                for (let u in t.attributes) {
                    let l = fc[u] || u.toLowerCase();
                    if (s[u] !== void 0) {
                        let c = n.accessors[t.attributes[u]],
                            h = Xr[c.componentType];
                        f[l] = h.name, p[l] = c.normalized === !0
                    }
                }
                return e.getDependency("bufferView", r).then(function(u) {
                    return new Promise(function(l, c) {
                        o.decodeDracoFile(u, function(h) {
                            for (let y in h.attributes) {
                                let g = h.attributes[y],
                                    d = p[y];
                                d !== void 0 && (g.normalized = d)
                            }
                            l(h)
                        }, a, f, Ge, c)
                    })
                })
            }
        },
        sc = class {
            constructor() {
                this.name = Kt.KHR_TEXTURE_TRANSFORM
            }
            extendTexture(t, e) {
                return (e.texCoord === void 0 || e.texCoord === t.channel) && e.offset === void 0 && e.rotation === void 0 && e.scale === void 0 || (t = t.clone(), e.texCoord !== void 0 && (t.channel = e.texCoord), e.offset !== void 0 && t.offset.fromArray(e.offset), e.rotation !== void 0 && (t.rotation = e.rotation), e.scale !== void 0 && t.repeat.fromArray(e.scale), t.needsUpdate = !0), t
            }
        },
        ac = class {
            constructor() {
                this.name = Kt.KHR_MESH_QUANTIZATION
            }
        },
        Pf = class extends Ri {
            constructor(t, e, n, o) {
                super(t, e, n, o)
            }
            copySampleValue_(t) {
                let e = this.resultBuffer,
                    n = this.sampleValues,
                    o = this.valueSize,
                    r = t * o * 3 + o;
                for (let s = 0; s !== o; s++) e[s] = n[r + s];
                return e
            }
            interpolate_(t, e, n, o) {
                let r = this.resultBuffer,
                    s = this.sampleValues,
                    a = this.valueSize,
                    p = a * 2,
                    f = a * 3,
                    u = o - e,
                    l = (n - e) / u,
                    c = l * l,
                    h = c * l,
                    y = t * f,
                    g = y - f,
                    d = -2 * h + 3 * c,
                    m = h - c,
                    x = 1 - d,
                    E = m - c + l;
                for (let b = 0; b !== a; b++) {
                    let S = s[g + b + a],
                        v = s[g + b + p] * u,
                        L = s[y + b + a],
                        I = s[y + b] * u;
                    r[b] = x * S + E * v + d * L + m * I
                }
                return r
            }
        },
        Y4 = new ze,
        pc = class extends Pf {
            interpolate_(t, e, n, o) {
                let r = super.interpolate_(t, e, n, o);
                return Y4.fromArray(r).normalize().toArray(r), r
            }
        },
        Vn = {
            FLOAT: 5126,
            FLOAT_MAT3: 35675,
            FLOAT_MAT4: 35676,
            FLOAT_VEC2: 35664,
            FLOAT_VEC3: 35665,
            FLOAT_VEC4: 35666,
            LINEAR: 9729,
            REPEAT: 10497,
            SAMPLER_2D: 35678,
            POINTS: 0,
            LINES: 1,
            LINE_LOOP: 2,
            LINE_STRIP: 3,
            TRIANGLES: 4,
            TRIANGLE_STRIP: 5,
            TRIANGLE_FAN: 6,
            UNSIGNED_BYTE: 5121,
            UNSIGNED_SHORT: 5123
        },
        Xr = {
            5120: Int8Array,
            5121: Uint8Array,
            5122: Int16Array,
            5123: Uint16Array,
            5125: Uint32Array,
            5126: Float32Array
        },
        j2 = {
            9728: $e,
            9729: We,
            9984: Pp,
            9985: Ur,
            9986: Po,
            9987: xn
        },
        J2 = {
            33071: Yn,
            33648: gr,
            10497: Jn
        },
        Pl = {
            SCALAR: 1,
            VEC2: 2,
            VEC3: 3,
            VEC4: 4,
            MAT2: 4,
            MAT3: 9,
            MAT4: 16
        },
        fc = {
            POSITION: "position",
            NORMAL: "normal",
            TANGENT: "tangent",
            TEXCOORD_0: "uv",
            TEXCOORD_1: "uv1",
            TEXCOORD_2: "uv2",
            TEXCOORD_3: "uv3",
            COLOR_0: "color",
            WEIGHTS_0: "skinWeight",
            JOINTS_0: "skinIndex"
        },
        to = {
            scale: "scale",
            translation: "position",
            rotation: "quaternion",
            weights: "morphTargetInfluences"
        },
        j4 = {
            CUBICSPLINE: void 0,
            LINEAR: Ao,
            STEP: _o
        },
        Bl = {
            OPAQUE: "OPAQUE",
            MASK: "MASK",
            BLEND: "BLEND"
        };

    function J4(i) {
        return i.DefaultMaterial === void 0 && (i.DefaultMaterial = new Ne({
            color: 16777215,
            emissive: 0,
            metalness: 1,
            roughness: 1,
            transparent: !1,
            depthTest: !0,
            side: Fn
        })), i.DefaultMaterial
    }

    function Go(i, t, e) {
        for (let n in e.extensions) i[n] === void 0 && (t.userData.gltfExtensions = t.userData.gltfExtensions || {}, t.userData.gltfExtensions[n] = e.extensions[n])
    }

    function li(i, t) {
        t.extras !== void 0 && (typeof t.extras == "object" ? Object.assign(i.userData, t.extras) : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + t.extras))
    }

    function K4(i, t, e) {
        let n = !1,
            o = !1,
            r = !1;
        for (let f = 0, u = t.length; f < u; f++) {
            let l = t[f];
            if (l.POSITION !== void 0 && (n = !0), l.NORMAL !== void 0 && (o = !0), l.COLOR_0 !== void 0 && (r = !0), n && o && r) break
        }
        if (!n && !o && !r) return Promise.resolve(i);
        let s = [],
            a = [],
            p = [];
        for (let f = 0, u = t.length; f < u; f++) {
            let l = t[f];
            if (n) {
                let c = l.POSITION !== void 0 ? e.getDependency("accessor", l.POSITION) : i.attributes.position;
                s.push(c)
            }
            if (o) {
                let c = l.NORMAL !== void 0 ? e.getDependency("accessor", l.NORMAL) : i.attributes.normal;
                a.push(c)
            }
            if (r) {
                let c = l.COLOR_0 !== void 0 ? e.getDependency("accessor", l.COLOR_0) : i.attributes.color;
                p.push(c)
            }
        }
        return Promise.all([Promise.all(s), Promise.all(a), Promise.all(p)]).then(function(f) {
            let u = f[0],
                l = f[1],
                c = f[2];
            return n && (i.morphAttributes.position = u), o && (i.morphAttributes.normal = l), r && (i.morphAttributes.color = c), i.morphTargetsRelative = !0, i
        })
    }

    function tg(i, t) {
        if (i.updateMorphTargets(), t.weights !== void 0)
            for (let e = 0, n = t.weights.length; e < n; e++) i.morphTargetInfluences[e] = t.weights[e];
        if (t.extras && Array.isArray(t.extras.targetNames)) {
            let e = t.extras.targetNames;
            if (i.morphTargetInfluences.length === e.length) {
                i.morphTargetDictionary = {};
                for (let n = 0, o = e.length; n < o; n++) i.morphTargetDictionary[e[n]] = n
            } else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")
        }
    }

    function eg(i) {
        let t, e = i.extensions && i.extensions[Kt.KHR_DRACO_MESH_COMPRESSION];
        if (e ? t = "draco:" + e.bufferView + ":" + e.indices + ":" + kl(e.attributes) : t = i.indices + ":" + kl(i.attributes) + ":" + i.mode, i.targets !== void 0)
            for (let n = 0, o = i.targets.length; n < o; n++) t += ":" + kl(i.targets[n]);
        return t
    }

    function kl(i) {
        let t = "",
            e = Object.keys(i).sort();
        for (let n = 0, o = e.length; n < o; n++) t += e[n] + ":" + i[e[n]] + ";";
        return t
    }

    function uc(i) {
        switch (i) {
            case Int8Array:
                return 1 / 127;
            case Uint8Array:
                return 1 / 255;
            case Int16Array:
                return 1 / 32767;
            case Uint16Array:
                return 1 / 65535;
            default:
                throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")
        }
    }

    function ng(i) {
        return i.search(/\.jpe?g($|\?)/i) > 0 || i.search(/^data\:image\/jpeg/) === 0 ? "image/jpeg" : i.search(/\.webp($|\?)/i) > 0 || i.search(/^data\:image\/webp/) === 0 ? "image/webp" : i.search(/\.ktx2($|\?)/i) > 0 || i.search(/^data\:image\/ktx2/) === 0 ? "image/ktx2" : "image/png"
    }
    var ig = new kt,
        lc = class {
            constructor(t = {}, e = {}) {
                this.json = t, this.extensions = {}, this.plugins = {}, this.options = e, this.cache = new X4, this.associations = new Map, this.primitiveCache = {}, this.nodeCache = {}, this.meshCache = {
                    refs: {},
                    uses: {}
                }, this.cameraCache = {
                    refs: {},
                    uses: {}
                }, this.lightCache = {
                    refs: {},
                    uses: {}
                }, this.sourceCache = {}, this.textureCache = {}, this.nodeNamesUsed = {};
                let n = !1,
                    o = -1,
                    r = !1,
                    s = -1;
                if (typeof navigator < "u") {
                    let a = navigator.userAgent;
                    n = /^((?!chrome|android).)*safari/i.test(a) === !0;
                    let p = a.match(/Version\/(\d+)/);
                    o = n && p ? parseInt(p[1], 10) : -1, r = a.indexOf("Firefox") > -1, s = r ? a.match(/Firefox\/([0-9]+)\./)[1] : -1
                }
                typeof createImageBitmap > "u" || n && o < 17 || r && s < 98 ? this.textureLoader = new Gs(this.options.manager) : this.textureLoader = new Xs(this.options.manager), this.textureLoader.setCrossOrigin(this.options.crossOrigin), this.textureLoader.setRequestHeader(this.options.requestHeader), this.fileLoader = new Vr(this.options.manager), this.fileLoader.setResponseType("arraybuffer"), this.options.crossOrigin === "use-credentials" && this.fileLoader.setWithCredentials(!0)
            }
            setExtensions(t) {
                this.extensions = t
            }
            setPlugins(t) {
                this.plugins = t
            }
            parse(t, e) {
                let n = this,
                    o = this.json,
                    r = this.extensions;
                this.cache.removeAll(), this.nodeCache = {}, this._invokeAll(function(s) {
                    return s._markDefs && s._markDefs()
                }), Promise.all(this._invokeAll(function(s) {
                    return s.beforeRoot && s.beforeRoot()
                })).then(function() {
                    return Promise.all([n.getDependencies("scene"), n.getDependencies("animation"), n.getDependencies("camera")])
                }).then(function(s) {
                    let a = {
                        scene: s[0][o.scene || 0],
                        scenes: s[0],
                        animations: s[1],
                        cameras: s[2],
                        asset: o.asset,
                        parser: n,
                        userData: {}
                    };
                    return Go(r, a, o), li(a, o), Promise.all(n._invokeAll(function(p) {
                        return p.afterRoot && p.afterRoot(a)
                    })).then(function() {
                        for (let p of a.scenes) p.updateMatrixWorld();
                        t(a)
                    })
                }).catch(e)
            }
            _markDefs() {
                let t = this.json.nodes || [],
                    e = this.json.skins || [],
                    n = this.json.meshes || [];
                for (let o = 0, r = e.length; o < r; o++) {
                    let s = e[o].joints;
                    for (let a = 0, p = s.length; a < p; a++) t[s[a]].isBone = !0
                }
                for (let o = 0, r = t.length; o < r; o++) {
                    let s = t[o];
                    s.mesh !== void 0 && (this._addNodeRef(this.meshCache, s.mesh), s.skin !== void 0 && (n[s.mesh].isSkinnedMesh = !0)), s.camera !== void 0 && this._addNodeRef(this.cameraCache, s.camera)
                }
            }
            _addNodeRef(t, e) {
                e !== void 0 && (t.refs[e] === void 0 && (t.refs[e] = t.uses[e] = 0), t.refs[e]++)
            }
            _getNodeRef(t, e, n) {
                if (t.refs[e] <= 1) return n;
                let o = n.clone(),
                    r = (s, a) => {
                        let p = this.associations.get(s);
                        p != null && this.associations.set(a, p);
                        for (let [f, u] of s.children.entries()) r(u, a.children[f])
                    };
                return r(n, o), o.name += "_instance_" + t.uses[e]++, o
            }
            _invokeOne(t) {
                let e = Object.values(this.plugins);
                e.push(this);
                for (let n = 0; n < e.length; n++) {
                    let o = t(e[n]);
                    if (o) return o
                }
                return null
            }
            _invokeAll(t) {
                let e = Object.values(this.plugins);
                e.unshift(this);
                let n = [];
                for (let o = 0; o < e.length; o++) {
                    let r = t(e[o]);
                    r && n.push(r)
                }
                return n
            }
            getDependency(t, e) {
                let n = t + ":" + e,
                    o = this.cache.get(n);
                if (!o) {
                    switch (t) {
                        case "scene":
                            o = this.loadScene(e);
                            break;
                        case "node":
                            o = this._invokeOne(function(r) {
                                return r.loadNode && r.loadNode(e)
                            });
                            break;
                        case "mesh":
                            o = this._invokeOne(function(r) {
                                return r.loadMesh && r.loadMesh(e)
                            });
                            break;
                        case "accessor":
                            o = this.loadAccessor(e);
                            break;
                        case "bufferView":
                            o = this._invokeOne(function(r) {
                                return r.loadBufferView && r.loadBufferView(e)
                            });
                            break;
                        case "buffer":
                            o = this.loadBuffer(e);
                            break;
                        case "material":
                            o = this._invokeOne(function(r) {
                                return r.loadMaterial && r.loadMaterial(e)
                            });
                            break;
                        case "texture":
                            o = this._invokeOne(function(r) {
                                return r.loadTexture && r.loadTexture(e)
                            });
                            break;
                        case "skin":
                            o = this.loadSkin(e);
                            break;
                        case "animation":
                            o = this._invokeOne(function(r) {
                                return r.loadAnimation && r.loadAnimation(e)
                            });
                            break;
                        case "camera":
                            o = this.loadCamera(e);
                            break;
                        default:
                            if (o = this._invokeOne(function(r) {
                                    return r != this && r.getDependency && r.getDependency(t, e)
                                }), !o) throw new Error("Unknown type: " + t);
                            break
                    }
                    this.cache.add(n, o)
                }
                return o
            }
            getDependencies(t) {
                let e = this.cache.get(t);
                if (!e) {
                    let n = this,
                        o = this.json[t + (t === "mesh" ? "es" : "s")] || [];
                    e = Promise.all(o.map(function(r, s) {
                        return n.getDependency(t, s)
                    })), this.cache.add(t, e)
                }
                return e
            }
            loadBuffer(t) {
                let e = this.json.buffers[t],
                    n = this.fileLoader;
                if (e.type && e.type !== "arraybuffer") throw new Error("THREE.GLTFLoader: " + e.type + " buffer type is not supported.");
                if (e.uri === void 0 && t === 0) return Promise.resolve(this.extensions[Kt.KHR_BINARY_GLTF].body);
                let o = this.options;
                return new Promise(function(r, s) {
                    n.load(Mi.resolveURL(e.uri, o.path), r, void 0, function() {
                        s(new Error('THREE.GLTFLoader: Failed to load buffer "' + e.uri + '".'))
                    })
                })
            }
            loadBufferView(t) {
                let e = this.json.bufferViews[t];
                return this.getDependency("buffer", e.buffer).then(function(n) {
                    let o = e.byteLength || 0,
                        r = e.byteOffset || 0;
                    return n.slice(r, r + o)
                })
            }
            loadAccessor(t) {
                let e = this,
                    n = this.json,
                    o = this.json.accessors[t];
                if (o.bufferView === void 0 && o.sparse === void 0) {
                    let s = Pl[o.type],
                        a = Xr[o.componentType],
                        p = o.normalized === !0,
                        f = new a(o.count * s);
                    return Promise.resolve(new le(f, s, p))
                }
                let r = [];
                return o.bufferView !== void 0 ? r.push(this.getDependency("bufferView", o.bufferView)) : r.push(null), o.sparse !== void 0 && (r.push(this.getDependency("bufferView", o.sparse.indices.bufferView)), r.push(this.getDependency("bufferView", o.sparse.values.bufferView))), Promise.all(r).then(function(s) {
                    let a = s[0],
                        p = Pl[o.type],
                        f = Xr[o.componentType],
                        u = f.BYTES_PER_ELEMENT,
                        l = u * p,
                        c = o.byteOffset || 0,
                        h = o.bufferView !== void 0 ? n.bufferViews[o.bufferView].byteStride : void 0,
                        y = o.normalized === !0,
                        g, d;
                    if (h && h !== l) {
                        let m = Math.floor(c / h),
                            x = "InterleavedBuffer:" + o.bufferView + ":" + o.componentType + ":" + m + ":" + o.count,
                            E = e.cache.get(x);
                        E || (g = new f(a, m * h, o.count * h / u), E = new _r(g, h / u), e.cache.add(x, E)), d = new Ar(E, p, c % h / u, y)
                    } else a === null ? g = new f(o.count * p) : g = new f(a, c, o.count * p), d = new le(g, p, y);
                    if (o.sparse !== void 0) {
                        let m = Pl.SCALAR,
                            x = Xr[o.sparse.indices.componentType],
                            E = o.sparse.indices.byteOffset || 0,
                            b = o.sparse.values.byteOffset || 0,
                            S = new x(s[1], E, o.sparse.count * m),
                            v = new f(s[2], b, o.sparse.count * p);
                        a !== null && (d = new le(d.array.slice(), d.itemSize, d.normalized)), d.normalized = !1;
                        for (let L = 0, I = S.length; L < I; L++) {
                            let C = S[L];
                            if (d.setX(C, v[L * p]), p >= 2 && d.setY(C, v[L * p + 1]), p >= 3 && d.setZ(C, v[L * p + 2]), p >= 4 && d.setW(C, v[L * p + 3]), p >= 5) throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")
                        }
                        d.normalized = y
                    }
                    return d
                })
            }
            loadTexture(t) {
                let e = this.json,
                    n = this.options,
                    r = e.textures[t].source,
                    s = e.images[r],
                    a = this.textureLoader;
                if (s.uri) {
                    let p = n.manager.getHandler(s.uri);
                    p !== null && (a = p)
                }
                return this.loadTextureImage(t, r, a)
            }
            loadTextureImage(t, e, n) {
                let o = this,
                    r = this.json,
                    s = r.textures[t],
                    a = r.images[e],
                    p = (a.uri || a.bufferView) + ":" + s.sampler;
                if (this.textureCache[p]) return this.textureCache[p];
                let f = this.loadImageSource(e, n).then(function(u) {
                    u.flipY = !1, u.name = s.name || a.name || "", u.name === "" && typeof a.uri == "string" && a.uri.startsWith("data:image/") === !1 && (u.name = a.uri);
                    let c = (r.samplers || {})[s.sampler] || {};
                    return u.magFilter = j2[c.magFilter] || We, u.minFilter = j2[c.minFilter] || xn, u.wrapS = J2[c.wrapS] || Jn, u.wrapT = J2[c.wrapT] || Jn, u.generateMipmaps = !u.isCompressedTexture && u.minFilter !== $e && u.minFilter !== We, o.associations.set(u, {
                        textures: t
                    }), u
                }).catch(function() {
                    return null
                });
                return this.textureCache[p] = f, f
            }
            loadImageSource(t, e) {
                let n = this,
                    o = this.json,
                    r = this.options;
                if (this.sourceCache[t] !== void 0) return this.sourceCache[t].then(l => l.clone());
                let s = o.images[t],
                    a = self.URL || self.webkitURL,
                    p = s.uri || "",
                    f = !1;
                if (s.bufferView !== void 0) p = n.getDependency("bufferView", s.bufferView).then(function(l) {
                    f = !0;
                    let c = new Blob([l], {
                        type: s.mimeType
                    });
                    return p = a.createObjectURL(c), p
                });
                else if (s.uri === void 0) throw new Error("THREE.GLTFLoader: Image " + t + " is missing URI and bufferView");
                let u = Promise.resolve(p).then(function(l) {
                    return new Promise(function(c, h) {
                        let y = c;
                        e.isImageBitmapLoader === !0 && (y = function(g) {
                            let d = new He(g);
                            d.needsUpdate = !0, c(d)
                        }), e.load(Mi.resolveURL(l, r.path), y, void 0, h)
                    })
                }).then(function(l) {
                    return f === !0 && a.revokeObjectURL(p), li(l, s), l.userData.mimeType = s.mimeType || ng(s.uri), l
                }).catch(function(l) {
                    throw console.error("THREE.GLTFLoader: Couldn't load texture", p), l
                });
                return this.sourceCache[t] = u, u
            }
            assignTexture(t, e, n, o) {
                let r = this;
                return this.getDependency("texture", n.index).then(function(s) {
                    if (!s) return null;
                    if (n.texCoord !== void 0 && n.texCoord > 0 && (s = s.clone(), s.channel = n.texCoord), r.extensions[Kt.KHR_TEXTURE_TRANSFORM]) {
                        let a = n.extensions !== void 0 ? n.extensions[Kt.KHR_TEXTURE_TRANSFORM] : void 0;
                        if (a) {
                            let p = r.associations.get(s);
                            s = r.extensions[Kt.KHR_TEXTURE_TRANSFORM].extendTexture(s, a), r.associations.set(s, p)
                        }
                    }
                    return o !== void 0 && (s.colorSpace = o), t[e] = s, s
                })
            }
            assignFinalMaterial(t) {
                let e = t.geometry,
                    n = t.material,
                    o = e.attributes.tangent === void 0,
                    r = e.attributes.color !== void 0,
                    s = e.attributes.normal === void 0;
                if (t.isPoints) {
                    let a = "PointsMaterial:" + n.uuid,
                        p = this.cache.get(a);
                    p || (p = new Lr, un.prototype.copy.call(p, n), p.color.copy(n.color), p.map = n.map, p.sizeAttenuation = !1, this.cache.add(a, p)), n = p
                } else if (t.isLine) {
                    let a = "LineBasicMaterial:" + n.uuid,
                        p = this.cache.get(a);
                    p || (p = new vr, un.prototype.copy.call(p, n), p.color.copy(n.color), p.map = n.map, this.cache.add(a, p)), n = p
                }
                if (o || r || s) {
                    let a = "ClonedMaterial:" + n.uuid + ":";
                    o && (a += "derivative-tangents:"), r && (a += "vertex-colors:"), s && (a += "flat-shading:");
                    let p = this.cache.get(a);
                    p || (p = n.clone(), r && (p.vertexColors = !0), s && (p.flatShading = !0), o && (p.normalScale && (p.normalScale.y *= -1), p.clearcoatNormalScale && (p.clearcoatNormalScale.y *= -1)), this.cache.add(a, p), this.associations.set(p, this.associations.get(n))), n = p
                }
                t.material = n
            }
            getMaterialType() {
                return Ne
            }
            loadMaterial(t) {
                let e = this,
                    n = this.json,
                    o = this.extensions,
                    r = n.materials[t],
                    s, a = {},
                    p = r.extensions || {},
                    f = [];
                if (p[Kt.KHR_MATERIALS_UNLIT]) {
                    let l = o[Kt.KHR_MATERIALS_UNLIT];
                    s = l.getMaterialType(), f.push(l.extendParams(a, r, e))
                } else {
                    let l = r.pbrMetallicRoughness || {};
                    if (a.color = new yt(1, 1, 1), a.opacity = 1, Array.isArray(l.baseColorFactor)) {
                        let c = l.baseColorFactor;
                        a.color.setRGB(c[0], c[1], c[2], Ge), a.opacity = c[3]
                    }
                    l.baseColorTexture !== void 0 && f.push(e.assignTexture(a, "map", l.baseColorTexture, Ue)), a.metalness = l.metallicFactor !== void 0 ? l.metallicFactor : 1, a.roughness = l.roughnessFactor !== void 0 ? l.roughnessFactor : 1, l.metallicRoughnessTexture !== void 0 && (f.push(e.assignTexture(a, "metalnessMap", l.metallicRoughnessTexture)), f.push(e.assignTexture(a, "roughnessMap", l.metallicRoughnessTexture))), s = this._invokeOne(function(c) {
                        return c.getMaterialType && c.getMaterialType(t)
                    }), f.push(Promise.all(this._invokeAll(function(c) {
                        return c.extendMaterialParams && c.extendMaterialParams(t, a)
                    })))
                }
                r.doubleSided === !0 && (a.side = Ze);
                let u = r.alphaMode || Bl.OPAQUE;
                if (u === Bl.BLEND ? (a.transparent = !0, a.depthWrite = !1) : (a.transparent = !1, u === Bl.MASK && (a.alphaTest = r.alphaCutoff !== void 0 ? r.alphaCutoff : .5)), r.normalTexture !== void 0 && s !== Ae && (f.push(e.assignTexture(a, "normalMap", r.normalTexture)), a.normalScale = new at(1, 1), r.normalTexture.scale !== void 0)) {
                    let l = r.normalTexture.scale;
                    a.normalScale.set(l, l)
                }
                if (r.occlusionTexture !== void 0 && s !== Ae && (f.push(e.assignTexture(a, "aoMap", r.occlusionTexture)), r.occlusionTexture.strength !== void 0 && (a.aoMapIntensity = r.occlusionTexture.strength)), r.emissiveFactor !== void 0 && s !== Ae) {
                    let l = r.emissiveFactor;
                    a.emissive = new yt().setRGB(l[0], l[1], l[2], Ge)
                }
                return r.emissiveTexture !== void 0 && s !== Ae && f.push(e.assignTexture(a, "emissiveMap", r.emissiveTexture, Ue)), Promise.all(f).then(function() {
                    let l = new s(a);
                    return r.name && (l.name = r.name), li(l, r), e.associations.set(l, {
                        materials: t
                    }), r.extensions && Go(o, l, r), l
                })
            }
            createUniqueName(t) {
                let e = ge.sanitizeNodeName(t || "");
                return e in this.nodeNamesUsed ? e + "_" + ++this.nodeNamesUsed[e] : (this.nodeNamesUsed[e] = 0, e)
            }
            loadGeometries(t) {
                let e = this,
                    n = this.extensions,
                    o = this.primitiveCache;

                function r(a) {
                    return n[Kt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a, e).then(function(p) {
                        return K2(p, a, e)
                    })
                }
                let s = [];
                for (let a = 0, p = t.length; a < p; a++) {
                    let f = t[a],
                        u = eg(f),
                        l = o[u];
                    if (l) s.push(l.promise);
                    else {
                        let c;
                        f.extensions && f.extensions[Kt.KHR_DRACO_MESH_COMPRESSION] ? c = r(f) : c = K2(new xe, f, e), o[u] = {
                            primitive: f,
                            promise: c
                        }, s.push(c)
                    }
                }
                return Promise.all(s)
            }
            loadMesh(t) {
                let e = this,
                    n = this.json,
                    o = this.extensions,
                    r = n.meshes[t],
                    s = r.primitives,
                    a = [];
                for (let p = 0, f = s.length; p < f; p++) {
                    let u = s[p].material === void 0 ? J4(this.cache) : this.getDependency("material", s[p].material);
                    a.push(u)
                }
                return a.push(e.loadGeometries(s)), Promise.all(a).then(function(p) {
                    let f = p.slice(0, p.length - 1),
                        u = p[p.length - 1],
                        l = [];
                    for (let h = 0, y = u.length; h < y; h++) {
                        let g = u[h],
                            d = s[h],
                            m, x = f[h];
                        if (d.mode === Vn.TRIANGLES || d.mode === Vn.TRIANGLE_STRIP || d.mode === Vn.TRIANGLE_FAN || d.mode === void 0) m = r.isSkinnedMesh === !0 ? new Qi(g, x) : new $t(g, x), m.isSkinnedMesh === !0 && m.normalizeSkinWeights(), d.mode === Vn.TRIANGLE_STRIP ? m.geometry = Il(m.geometry, ia) : d.mode === Vn.TRIANGLE_FAN && (m.geometry = Il(m.geometry, kr));
                        else if (d.mode === Vn.LINES) m = new vs(g, x);
                        else if (d.mode === Vn.LINE_STRIP) m = new So(g, x);
                        else if (d.mode === Vn.LINE_LOOP) m = new Ls(g, x);
                        else if (d.mode === Vn.POINTS) m = new Mo(g, x);
                        else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: " + d.mode);
                        Object.keys(m.geometry.morphAttributes).length > 0 && tg(m, r), m.name = e.createUniqueName(r.name || "mesh_" + t), li(m, r), d.extensions && Go(o, m, d), e.assignFinalMaterial(m), l.push(m)
                    }
                    for (let h = 0, y = l.length; h < y; h++) e.associations.set(l[h], {
                        meshes: t,
                        primitives: h
                    });
                    if (l.length === 1) return r.extensions && Go(o, l[0], r), l[0];
                    let c = new pn;
                    r.extensions && Go(o, c, r), e.associations.set(c, {
                        meshes: t
                    });
                    for (let h = 0, y = l.length; h < y; h++) c.add(l[h]);
                    return c
                })
            }
            loadCamera(t) {
                let e, n = this.json.cameras[t],
                    o = n[n.type];
                if (!o) {
                    console.warn("THREE.GLTFLoader: Missing camera parameters.");
                    return
                }
                return n.type === "perspective" ? e = new Ve(fl.radToDeg(o.yfov), o.aspectRatio || 1, o.znear || 1, o.zfar || 2e6) : n.type === "orthographic" && (e = new Si(-o.xmag, o.xmag, o.ymag, -o.ymag, o.znear, o.zfar)), n.name && (e.name = this.createUniqueName(n.name)), li(e, n), Promise.resolve(e)
            }
            loadSkin(t) {
                let e = this.json.skins[t],
                    n = [];
                for (let o = 0, r = e.joints.length; o < r; o++) n.push(this._loadNodeShallow(e.joints[o]));
                return e.inverseBindMatrices !== void 0 ? n.push(this.getDependency("accessor", e.inverseBindMatrices)) : n.push(null), Promise.all(n).then(function(o) {
                    let r = o.pop(),
                        s = o,
                        a = [],
                        p = [];
                    for (let f = 0, u = s.length; f < u; f++) {
                        let l = s[f];
                        if (l) {
                            a.push(l);
                            let c = new kt;
                            r !== null && c.fromArray(r.array, f * 16), p.push(c)
                        } else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', e.joints[f])
                    }
                    return new Lo(a, p)
                })
            }
            loadAnimation(t) {
                let e = this.json,
                    n = this,
                    o = e.animations[t],
                    r = o.name ? o.name : "animation_" + t,
                    s = [],
                    a = [],
                    p = [],
                    f = [],
                    u = [];
                for (let l = 0, c = o.channels.length; l < c; l++) {
                    let h = o.channels[l],
                        y = o.samplers[h.sampler],
                        g = h.target,
                        d = g.node,
                        m = o.parameters !== void 0 ? o.parameters[y.input] : y.input,
                        x = o.parameters !== void 0 ? o.parameters[y.output] : y.output;
                    g.node !== void 0 && (s.push(this.getDependency("node", d)), a.push(this.getDependency("accessor", m)), p.push(this.getDependency("accessor", x)), f.push(y), u.push(g))
                }
                return Promise.all([Promise.all(s), Promise.all(a), Promise.all(p), Promise.all(f), Promise.all(u)]).then(function(l) {
                    let c = l[0],
                        h = l[1],
                        y = l[2],
                        g = l[3],
                        d = l[4],
                        m = [];
                    for (let E = 0, b = c.length; E < b; E++) {
                        let S = c[E],
                            v = h[E],
                            L = y[E],
                            I = g[E],
                            C = d[E];
                        if (S === void 0) continue;
                        S.updateMatrix && S.updateMatrix();
                        let _ = n._createAnimationTracks(S, v, L, I, C);
                        if (_)
                            for (let V = 0; V < _.length; V++) m.push(_[V])
                    }
                    let x = new Io(r, void 0, m);
                    return li(x, o), x
                })
            }
            createNodeMesh(t) {
                let e = this.json,
                    n = this,
                    o = e.nodes[t];
                return o.mesh === void 0 ? null : n.getDependency("mesh", o.mesh).then(function(r) {
                    let s = n._getNodeRef(n.meshCache, o.mesh, r);
                    return o.weights !== void 0 && s.traverse(function(a) {
                        if (a.isMesh)
                            for (let p = 0, f = o.weights.length; p < f; p++) a.morphTargetInfluences[p] = o.weights[p]
                    }), s
                })
            }
            loadNode(t) {
                let e = this.json,
                    n = this,
                    o = e.nodes[t],
                    r = n._loadNodeShallow(t),
                    s = [],
                    a = o.children || [];
                for (let f = 0, u = a.length; f < u; f++) s.push(n.getDependency("node", a[f]));
                let p = o.skin === void 0 ? Promise.resolve(null) : n.getDependency("skin", o.skin);
                return Promise.all([r, Promise.all(s), p]).then(function(f) {
                    let u = f[0],
                        l = f[1],
                        c = f[2];
                    c !== null && u.traverse(function(h) {
                        h.isSkinnedMesh && h.bind(c, ig)
                    });
                    for (let h = 0, y = l.length; h < y; h++) u.add(l[h]);
                    return u
                })
            }
            _loadNodeShallow(t) {
                let e = this.json,
                    n = this.extensions,
                    o = this;
                if (this.nodeCache[t] !== void 0) return this.nodeCache[t];
                let r = e.nodes[t],
                    s = r.name ? o.createUniqueName(r.name) : "",
                    a = [],
                    p = o._invokeOne(function(f) {
                        return f.createNodeMesh && f.createNodeMesh(t)
                    });
                return p && a.push(p), r.camera !== void 0 && a.push(o.getDependency("camera", r.camera).then(function(f) {
                    return o._getNodeRef(o.cameraCache, r.camera, f)
                })), o._invokeAll(function(f) {
                    return f.createNodeAttachment && f.createNodeAttachment(t)
                }).forEach(function(f) {
                    a.push(f)
                }), this.nodeCache[t] = Promise.all(a).then(function(f) {
                    let u;
                    if (r.isBone === !0 ? u = new Cr : f.length > 1 ? u = new pn : f.length === 1 ? u = f[0] : u = new be, u !== f[0])
                        for (let l = 0, c = f.length; l < c; l++) u.add(f[l]);
                    if (r.name && (u.userData.name = r.name, u.name = s), li(u, r), r.extensions && Go(n, u, r), r.matrix !== void 0) {
                        let l = new kt;
                        l.fromArray(r.matrix), u.applyMatrix4(l)
                    } else r.translation !== void 0 && u.position.fromArray(r.translation), r.rotation !== void 0 && u.quaternion.fromArray(r.rotation), r.scale !== void 0 && u.scale.fromArray(r.scale);
                    if (!o.associations.has(u)) o.associations.set(u, {});
                    else if (r.mesh !== void 0 && o.meshCache.refs[r.mesh] > 1) {
                        let l = o.associations.get(u);
                        o.associations.set(u, {
                            ...l
                        })
                    }
                    return o.associations.get(u).nodes = t, u
                }), this.nodeCache[t]
            }
            loadScene(t) {
                let e = this.extensions,
                    n = this.json.scenes[t],
                    o = this,
                    r = new pn;
                n.name && (r.name = o.createUniqueName(n.name)), li(r, n), n.extensions && Go(e, r, n);
                let s = n.nodes || [],
                    a = [];
                for (let p = 0, f = s.length; p < f; p++) a.push(o.getDependency("node", s[p]));
                return Promise.all(a).then(function(p) {
                    for (let u = 0, l = p.length; u < l; u++) r.add(p[u]);
                    let f = u => {
                        let l = new Map;
                        for (let [c, h] of o.associations)(c instanceof un || c instanceof He) && l.set(c, h);
                        return u.traverse(c => {
                            let h = o.associations.get(c);
                            h != null && l.set(c, h)
                        }), l
                    };
                    return o.associations = f(r), r
                })
            }
            _createAnimationTracks(t, e, n, o, r) {
                let s = [],
                    a = t.name ? t.name : t.uuid,
                    p = [];
                to[r.path] === to.weights ? t.traverse(function(c) {
                    c.morphTargetInfluences && p.push(c.name ? c.name : c.uuid)
                }) : p.push(a);
                let f;
                switch (to[r.path]) {
                    case to.weights:
                        f = ii;
                        break;
                    case to.rotation:
                        f = oi;
                        break;
                    case to.translation:
                    case to.scale:
                        f = ri;
                        break;
                    default:
                        n.itemSize === 1 ? f = ii : f = ri;
                        break
                }
                let u = o.interpolation !== void 0 ? j4[o.interpolation] : Ao,
                    l = this._getArrayFromAccessor(n);
                for (let c = 0, h = p.length; c < h; c++) {
                    let y = new f(p[c] + "." + to[r.path], e.array, l, u);
                    o.interpolation === "CUBICSPLINE" && this._createCubicSplineTrackInterpolant(y), s.push(y)
                }
                return s
            }
            _getArrayFromAccessor(t) {
                let e = t.array;
                if (t.normalized) {
                    let n = uc(e.constructor),
                        o = new Float32Array(e.length);
                    for (let r = 0, s = e.length; r < s; r++) o[r] = e[r] * n;
                    e = o
                }
                return e
            }
            _createCubicSplineTrackInterpolant(t) {
                t.createInterpolant = function(n) {
                    let o = this instanceof oi ? pc : Pf;
                    return new o(this.times, this.values, this.getValueSize() / 3, n)
                }, t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0
            }
        };

    function og(i, t, e) {
        let n = t.attributes,
            o = new wn;
        if (n.POSITION !== void 0) {
            let a = e.json.accessors[n.POSITION],
                p = a.min,
                f = a.max;
            if (p !== void 0 && f !== void 0) {
                if (o.set(new D(p[0], p[1], p[2]), new D(f[0], f[1], f[2])), a.normalized) {
                    let u = uc(Xr[a.componentType]);
                    o.min.multiplyScalar(u), o.max.multiplyScalar(u)
                }
            } else {
                console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
                return
            }
        } else return;
        let r = t.targets;
        if (r !== void 0) {
            let a = new D,
                p = new D;
            for (let f = 0, u = r.length; f < u; f++) {
                let l = r[f];
                if (l.POSITION !== void 0) {
                    let c = e.json.accessors[l.POSITION],
                        h = c.min,
                        y = c.max;
                    if (h !== void 0 && y !== void 0) {
                        if (p.setX(Math.max(Math.abs(h[0]), Math.abs(y[0]))), p.setY(Math.max(Math.abs(h[1]), Math.abs(y[1]))), p.setZ(Math.max(Math.abs(h[2]), Math.abs(y[2]))), c.normalized) {
                            let g = uc(Xr[c.componentType]);
                            p.multiplyScalar(g)
                        }
                        a.max(p)
                    } else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")
                }
            }
            o.expandByVector(a)
        }
        i.boundingBox = o;
        let s = new fn;
        o.getCenter(s.center), s.radius = o.min.distanceTo(o.max) / 2, i.boundingSphere = s
    }

    function K2(i, t, e) {
        let n = t.attributes,
            o = [];

        function r(s, a) {
            return e.getDependency("accessor", s).then(function(p) {
                i.setAttribute(a, p)
            })
        }
        for (let s in n) {
            let a = fc[s] || s.toLowerCase();
            a in i.attributes || o.push(r(n[s], a))
        }
        if (t.indices !== void 0 && !i.index) {
            let s = e.getDependency("accessor", t.indices).then(function(a) {
                i.setIndex(a)
            });
            o.push(s)
        }
        return jt.workingColorSpace !== Ge && "COLOR_0" in n && console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${jt.workingColorSpace}" not supported.`), li(i, t), og(i, t, e), Promise.all(o).then(function() {
            return t.targets !== void 0 ? K4(i, t.targets, e) : i
        })
    }

    function Bf(i) {
        let t = new Map,
            e = new Map,
            n = i.clone();
        return em(i, n, function(o, r) {
            t.set(r, o), e.set(o, r)
        }), n.traverse(function(o) {
            if (!o.isSkinnedMesh) return;
            let r = o,
                s = t.get(o),
                a = s.skeleton.bones;
            r.skeleton = s.skeleton.clone(), r.bindMatrix.copy(s.bindMatrix), r.skeleton.bones = a.map(function(p) {
                return e.get(p)
            }), r.bind(r.skeleton, r.bindMatrix)
        }), n
    }

    function em(i, t, e) {
        e(i, t);
        for (let n = 0; n < i.children.length; n++) em(i.children[n], t.children[n], e)
    }

    var In = Math.SQRT1_2,
        Gn = (i, t) => [(i - t) * In, (-i - t) * In],
        pa = (i, t) => [(i - t) * In, (-i - t) * In],
        Vl = 7,
        ce = () => (Vl = Vl * 16807 % 2147483647, Vl / 2147483647),
        Ot = (i, t) => i + (t - i) * Math.random(),
        Nl = (i, t, e) => i + (t - i) * e,
        Ul = (i, t, e) => (e = Math.min(1, Math.max(0, (e - i) / (t - i))), e * e * (3 - 2 * e)),
        qr = {
            value: 0
        };

    function q4() {
        let t = new Uint8Array(262144),
            e = {},
            n = p => e[p] || (e[p] = Array.from({
                length: p * p
            }, ce)),
            o = (p, f, u) => {
                let l = n(u);
                p *= u, f *= u;
                let c = Math.floor(p),
                    h = Math.floor(f),
                    y = Ul(0, 1, p - c),
                    g = Ul(0, 1, f - h),
                    d = (m, x) => l[(x % u + u) % u * u + (m % u + u) % u];
                return Nl(Nl(d(c, h), d(c + 1, h), y), Nl(d(c, h + 1), d(c + 1, h + 1), y), g)
            },
            r = 9,
            s = Array.from({
                length: r * r
            }, () => [ce(), ce(), ce()]);
        for (let p = 0; p < 256; p++)
            for (let f = 0; f < 256; f++) {
                let u = f / 256,
                    l = p / 256,
                    c = o(u, l, 4) * .5 + o(u, l, 8) * .25 + o(u, l, 16) * .15 + o(u, l, 32) * .1,
                    h = u * r + (o(u, l, 16) - .5) * .35,
                    y = l * r + (o(l, u, 16) - .5) * .35,
                    g = Math.floor(h),
                    d = Math.floor(y),
                    m = 9,
                    x = 9,
                    E = 0;
                for (let S = -2; S <= 2; S++)
                    for (let v = -2; v <= 2; v++) {
                        let L = s[(d + S + r) % r * r + (g + v + r) % r],
                            I = Math.hypot(g + v + L[0] - h, d + S + L[1] - y);
                        I < m ? (x = m, m = I, E = L[2]) : I < x && (x = I)
                    }
                let b = (p * 256 + f) * 4;
                t[b] = c * 255, t[b + 1] = Math.min(1, (x - m) * 1.6) * 255, t[b + 2] = E * 255, t[b + 3] = o(u, l, 64) * 255
            }
        let a = new vo(t, 256, 256);
        return a.wrapS = a.wrapT = Jn, a.magFilter = We, a.minFilter = xn, a.generateMipmaps = !0, a.anisotropy = 4, a.needsUpdate = !0, a
    }
    var Ol = q4(),
        Z2 = (i, t) => Math.sin(i * .9 + 1.3) * Math.sin(t * .8 + .4) * .5 + Math.sin(i * 2.1 + t * 1.3) * .3 + Math.sin(t * 2.7 - i * 1.7) * .2;

    function fa(i = 1, t = 4865080) {
        let e = new Ne({
            color: t,
            flatShading: !0,
            roughness: .95
        });
        return e.userData.heat = {
            value: i
        }, e.onBeforeCompile = n => {
            n.uniforms.tN = {
                value: Ol
            }, n.uniforms.uT = qr, n.uniforms.uH = e.userData.heat, n.vertexShader = n.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vRP;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vRP=position;`), n.fragmentShader = n.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vRP;uniform sampler2D tN;uniform float uT,uH;`).replace("#include <emissivemap_fragment>", `{vec2 q=vRP.xy*.34+vRP.z*.21;vec4 n=texture2D(tN,q);float c=1.-smoothstep(.0,.13,n.g);float p=.65+.35*sin(uT*2.2+n.b*9.+vRP.y*3.);
      diffuseColor.rgb*=.7+.6*n.r;totalEmissiveRadiance+=c*uH*p*vec3(2.7,.36,.02)*smoothstep(.32,.62,texture2D(tN,q*.45+.3).r+.12);totalEmissiveRadiance+=vec3(.5,.09,.01)*uH*(1.-smoothstep(0.,.45,n.g))*.35;}`)
        }, e.customProgramCacheKey = () => "rock", e
    }

    function ui(i = 1, t = 1, e = .28, n = 0) {
        let o = new Ci(i, t),
            r = o.attributes.position,
            s = new D;
        for (let a = 0; a < r.count; a++) {
            s.fromBufferAttribute(r, a);
            let p = 1 + e * (Math.sin(s.x * 3.1 / i + n * 1.7) * Math.sin(s.y * 2.7 / i + n) * Math.sin(s.z * 3.3 / i + n * 2.3) + .4 * Math.sin(s.x * 7 / i + s.z * 5 / i + n));
            s.multiplyScalar(p), r.setXYZ(a, s.x, s.y, s.z)
        }
        return o.computeVertexNormals(), o
    }
    var Q4 = i => {
            let t = new xe;
            for (let e of ["position", "normal", "uv"]) {
                let n = i.attributes[e];
                if (!n) continue;
                let o = new Float32Array(n.count * n.itemSize);
                for (let r = 0; r < n.count; r++)
                    for (let s = 0; s < n.itemSize; s++) o[r * n.itemSize + s] = n.getComponent(r, s);
                t.setAttribute(e, new le(o, n.itemSize))
            }
            return i.index && t.setIndex(Array.from(i.index.array)), t
        },
        Zr = (i, t) => {
            i = i.index ? i.toNonIndexed() : i;
            let e = new yt(t),
                n = i.attributes.position.count,
                o = new Float32Array(n * 3);
            for (let r = 0; r < n; r++) e.toArray(o, r * 3);
            return i.setAttribute("color", new le(o, 3)), i.deleteAttribute("uv"), i
        },
        mn = (i, t, e, n, o, r, s, a = 0, p = 0, f = 0) => {
            let u = new Ai(i, t, e);
            return u.applyMatrix4(new kt().makeRotationFromEuler(new Je(a, p, f))), u.translate(n, o, r), Zr(u, s)
        },
        Wo = (i, t, e, n, o, r, s, a = 0, p = 0, f = 8) => {
            let u = new ei(i, t, e, f);
            return u.applyMatrix4(new kt().makeRotationFromEuler(new Je(a, 0, p))), u.translate(n, o, r), Zr(u, s)
        };

    function q2() {
        return An([Wo(.035, .04, 1.15, 0, .3, 0, 7029795), mn(.1, .13, .1, 0, .82, 0, 5593183), Wo(.015, .06, .42, .24, .79, 0, 10133674, 0, -1.35, 5), Wo(.06, .015, .42, -.24, .79, 0, 10133674, 0, -1.79, 5)])
    }

    function Q2() {
        let i = new Yi(.44, 10, 5, 0, Math.PI * 2, 0, Math.PI / 2);
        return i.scale(1, .72, 1.05), i.translate(0, .6, -.02), An([Zr(i, 9067030), Wo(.47, .48, .04, 0, .6, .06, 7029776, 0, 0, 12), mn(.1, .06, .86, 0, .9, -.02, 6241294), Wo(.1, .12, .12, 0, .74, .42, 2763306, 1.45)])
    }


