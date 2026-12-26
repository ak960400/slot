    /* ===== 우편함: 선물 코드로 주고받기 (서버 없음, 카톡으로 링크를 보냄) ===== */
    // ADVG2: 장비 하나를 20~30바이트로 눌러 담는다. 링크(#g=코드)로도, 글 통째 붙여 넣기로도 받는다. 옛 코드(ADVG1)도 읽는다
    var MB = null, MAILMAX = 40, mArm = 0, giftIn = "";
    var mHash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36) }, mH6 = s => mHash(s).padStart(6, "0").slice(-6);
    var MKEY = "atk hp def crit cd as ls ll ms sk cdr bd all rf rc rl rp ra gf mf".split(" "), MSL = "whsagnrbpf".split(""), MCL = ["k", "m", "r"], MGM = "restd".split("");      // 순서를 바꾸면 옛 코드가 깨진다. 늘릴 때는 뒤에만
    var mB64 = u => btoa(Array.from(u, x => String.fromCharCode(x)).join("")).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), mU64 = b => Uint8Array.from(atob(b.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
    function mEnc(p) {
        let B = [], by = v => B.push(v & 255), nu = v => { v = Math.max(0, Math.round(v)); while (v > 127) { by(v % 128 + 128); v = Math.floor(v / 128) } by(v) }, st = t => { let u = new TextEncoder().encode(t); nu(u.length); for (let c of u) by(c) };
        st(p.id); st(p.f); st(p.t); nu(p.g); nu(p.s); nu(p.i.length);
        for (let i of p.i) {
            by(MSL.indexOf(i.s) | i.q << 4 | (i.an ? 128 : 0)); nu(i.lv); by(i.e || 0); if (i.s === "w") by(MCL.indexOf(i.wt || "k"));
            if (i.q === 3) st(i.ep + (i.cx ? "," + i.cx : "")); else if (i.q === 4) by(i.set);
            let K = Object.keys(i.base); by(K.length); for (let a of K) by(MKEY.indexOf(a)), nu(i.base[a] * 10);
            by(i.o.length); for (let o of i.o) by(MKEY.indexOf(o.k)), nu(o.v * 10), by(Math.round(o.t));
            let g = i.g || []; by(g.length); for (let x of g) by(x ? 1 + MGM.indexOf(x.t) * 16 + x.l : 0)
        }
        nu(p.pe.length); for (let x of p.pe) by(x.sp | x.q << 4); nu(p.eg.length); for (let x of p.eg) by(x.q), nu(x.n);
        let M = Object.entries(p.gm).filter(x => x[1] > 0); nu(M.length); for (let [a, n] of M) by(MGM.indexOf(a[0]) * 16 + +a.slice(1)), nu(n);
        let b = mB64(B); return `ADVG3.${b}.${mH6(b)}`
    }
    function mDec2(b, v3) {
        let B = mU64(b), at = 0, by = () => { if (at >= B.length) throw 0; return B[at++] }, nu = () => { let v = 0, m = 1, c; do { c = by(); v += (c & 127) * m; m *= 128 } while (c > 127); return v }, st = () => { let n = nu(), t = new TextDecoder().decode(B.slice(at, at + n)); at += n; return t };
        let p = {id: st(), f: st(), t: st(), g: nu(), s: nu(), i: [], pe: [], eg: [], gm: {}}, n = Math.min(nu(), MAILMAX);
        while (n--) {
            let a = by(), i = {s: MSL[a & 15], q: a >> 4 & 7, base: {}, o: [], g: []}; if (a & 128) i.an = 1; i.lv = nu(); i.e = by(); if (v3) i.r = ITV; if (i.s === "w") i.wt = MCL[by()];
            if (i.q === 3) { [i.ep, i.cx] = st().split(","); i.n = (i.an ? "고대의 " : "") + (EP[i.ep] ? EP[i.ep].n : "") } else if (i.q === 4) { i.set = by(); i.n = SETS[i.set] ? (i.an ? "고대의 " : "") + SETS[i.set].n + "의 " + SETN[i.s] : "" } else if (!v3) { let x = by(); i.n = x === 255 ? st() : (i.q ? PRE[i.q][x] + " " : "") + NAMES[i.s === "w" ? "w" + i.wt : i.s][i.q] }
            for (let c = by(); c--;) { let a = MKEY[by()]; i.base[a] = nu() / (v3 ? 10 : 1) } for (let c = by(); c--;) { let k = MKEY[by()], v = nu() / (v3 ? 10 : 1), t = by(); i.o.push({k, v, t: t & 127, x2: t >> 7}) } for (let c = by(); c--;) { let x = by(); i.g.push(x ? {t: MGM[x - 1 >> 4], l: x - 1 & 15} : null) } p.i.push(i)
        }
        for (let c = nu(); c--;) { let x = by(); p.pe.push({sp: x & 15, q: x >> 4}) } for (let c = nu(); c--;) p.eg.push({q: by(), n: nu()}); for (let c = nu(); c--;) { let x = by(); p.gm[MGM[x >> 4] + (x & 15)] = nu() } return p
    }
    function mDec(t) {          // 카톡 글을 통째로 붙여도 코드만 찾아낸다
        t = String(t).replace(/\s+/g, ""); let j = null, m = t.match(/ADVG[23]\.([\w-]+)\.([0-9a-z]{6})/), v3 = m && m[0][4] === "3", o = m ? null : t.match(/ADVG1\.([\w-]+)\.([0-9a-z]+)\./);
        try { if (m) { if (mH6(m[1]) !== m[2]) return null; j = mDec2(m[1], v3) } else if (o) { if (mHash(o[1]) !== o[2]) return null; j = JSON.parse(decodeURIComponent(escape(atob(o[1].replace(/-/g, "+").replace(/_/g, "/"))))) } } catch { return null }
        if (!j || typeof j.id !== "string" || !Array.isArray(j.i)) return null; let gm = {}; for (let a in j.gm || {}) if (GEM[a[0]] && +a.slice(1) >= 1 && +a.slice(1) <= 9) { let u = a[0] + (v3 ? Math.min(GEMMAX, +a.slice(1)) : gemOld(+a.slice(1))); gm[u] = (gm[u] || 0) + Math.floor(advNum(j.gm[a], 0, 1e5, 0)) }
        return {id: advEsc(j.id).slice(0, 30), f: advEsc(j.f).slice(0, 8), t: advEsc(j.t).slice(0, 8), g: Math.floor(advNum(j.g, 0, 1e9, 0)), s: Math.floor(advNum(j.s, 0, 1e7, 0)), i: j.i.slice(0, MAILMAX).map(x => advFix(x)).filter(Boolean), pe: (j.pe || []).filter(x => PET[x.sp] && PQ[x.q]).slice(0, 8), eg: (j.eg || []).filter(x => PQ[x.q]).map(x => ({q: x.q, n: advNum(x.n, 1, 999, 150)})).slice(0, 50), gm}
    }
    var mParts = (p, sp) => [...p.i.map(x => sp(x.n + (x.e ? " +" + x.e : ""), advCol(x))), ...(p.pe || []).map(x => sp("펫 " + petN(x), PC[x.q])), ...(p.eg || []).map(x => sp(PQ[x.q] + " 알", PC[x.q])), ...Object.entries(p.gm || {}).filter(x => x[1] > 0).map(([a, n]) => sp(`${GEM[a[0]].n} ${a.slice(1)}단계 ${n}개`, GEM[a[0]].c)), p.g ? sp("금화 " + p.g.toLocaleString()) : "", p.s ? sp("강화석 " + p.s.toLocaleString()) : ""].filter(Boolean);
    var mList = p => mParts(p, (t, c) => `<span${c ? ` style="color:${c}"` : ""}>${t}</span>`).join(", "), mAny = p => p.i.length || p.g || p.s || (p.pe || []).length || (p.eg || []).length || Object.values(p.gm || {}).some(Boolean);
    var mURL = c => (location.protocol === "https:" ? location.origin + location.pathname.replace(/index\.html$/, "") : "https://ak960400.github.io/slot/adventure/") + "#g=" + c;
    var mText = (p, c) => { let L = mParts(p, t => t), n = L.length; return `[드레드나이트 선물] ${p.f} → ${p.t}\n${L.slice(0, 6).join(", ")}${n > 6 ? ` 외 ${n - 6}가지` : ""}\n아래 링크를 누르면 받을 수 있어요. 안 열리면 이 글을 통째로 복사해서 게임 우편함 → 선물 받기에 붙여 넣으세요.\n${/^ADVG1/.test(c) ? c : mURL(c)}` };
    // 받은 장비 넣기: 지금 직업이 못 쓰는 무기와 가방에 안 들어가는 것은 우편함 보관함에 남긴다 (보관함은 세 직업이 같이 쓴다)
    function mPut(L) { let keep = [], n = 0; for (let i of L) if (myW(i) && T.bag.length < bagMax()) T.bag.push(i), gotAdd(i), n++; else keep.push(packIt(i)); AD.mail.h = keep.concat(AD.mail.h || []).slice(0, 200); bagDirty = 1; return n }
    function petGet(P) { let m0 = petNew({sp: P.sp, q: P.q}); return m0 ? petN(P) + ": " + m0 : ""; let o = AD.pets.findIndex(x => x.sp === P.sp); if (o >= 0 && AD.pets[o].q >= P.q) { let n = 20 * (P.q + 1); AD.stone += n; return `${petN(P)}: 이미 같거나 더 좋은 펫이 있어 강화석 ${n}개로 받았습니다` } if (o >= 0) AD.pets[o] = {...P}; else AD.pets.push({...P}), o = AD.pets.length - 1; if (AD.pet < 0) AD.pet = o; petMesh(); ne = advStat(T.eq); return "" }
    function mHeld() { let L = (AD.mail.h || []).map(x => advFix(x)).filter(Boolean); AD.mail.h = []; return mPut(L) }
    // 링크로 들어온 선물
    function giftHash() { let m = location.hash.match(/g=(ADVG[\w.-]+)/); if (!m) return; giftIn = m[1]; try { history.replaceState(null, "", location.pathname + location.search) } catch { } if (k.mode === "menu") { if (AD.name && giftFor()) { advMenu("mailG"); Dt("mTk").click() } else if (AD.name && !advNames().includes((mDec(giftIn) || {}).t)) advMenu("mailG"); else giftAuto() } else if (AD.name) advNote("선물이 왔습니다. 첫 화면 우편함에서 받으세요") }
    // 받는 사람 이름이 이 폰에 있거나 캐릭터가 하나뿐이면 고를 것 없이 바로 받는다
    function giftAuto() { let p = giftIn && mDec(giftIn), L = advNames(), n = p && (L.includes(p.t) ? p.t : L.length === 1 ? L[0] : ""); if (!n || AD.name === n && AD.view !== "mailG") return; if (AD.name !== n) { let d = advRead(n) || {}; if (d.pin) return advMenu("pin", n); advPickName(n) } }
    var giftFor = () => { let p = giftIn && mDec(giftIn), L = advNames(); return p && (p.t === AD.name || L.length === 1 && L[0] === AD.name) && !AD.mail.r.includes(p.id) };
    addEventListener("hashchange", giftHash); giftHash();
    async function mCopy(t) {
        try { await navigator.clipboard.writeText(t); return !0 } catch { }
        let a = document.createElement("textarea"), ok = !1; a.value = t; a.readOnly = !0; a.style.cssText = "position:fixed;left:0;top:0;opacity:0"; document.body.appendChild(a); a.select(); a.setSelectionRange(0, t.length); try { ok = document.execCommand("copy") } catch { } a.remove(); return ok
    }
    var mGems = () => gemList().map(([t, l, c]) => { let a = t + l, n = MB.gm[a] || 0; return `<div class="mgr"><span><span class="si">${icX("g" + t)}</span><b style="color:${GEM[t].c}">${GEM[t].n} ${l}단계</b><small>${c}개 있음</small></span><button data-mg="${a}" data-mv="-1" aria-label="하나 빼기">−</button><em>${n}</em><button data-mg="${a}" data-mv="1" aria-label="하나 더">+</button><button data-mg="${a}" data-mv="all">전부</button></div>` }).join("") || '<p class="mt">가진 보석이 없습니다.</p>';
    var mSum = () => mAny(MB) ? mList(MB) : "보낼 것을 눌러 고르세요. 잠근 장비는 나오지 않습니다.";
    var mGear = () => [...Object.values(T.eq).filter(Boolean), ...T.bag].filter(i => !i.lk).sort(bagCmp());
    function mailView(v, x) {
        let M = AD.mail, bk = a => "", held = (M.h || []).length;
        if (v === "mail") return `<p class="mt"><b>우편함</b> · 카톡으로 선물을 주고받습니다</p>${held ? `<div class="mls"><div><span><b>보관 중인 장비 ${held}개</b><small>${(M.h || []).slice(0, 3).map(i => advEsc(i.n)).join(", ")}${held > 3 ? " 외" : ""}. 다른 직업 무기는 그 직업으로 바꾼 뒤 꺼내세요.</small></span><button class="btn" data-m="held">꺼내기</button></div></div>` : ""}${(M.n || []).length ? `<div class="mls">${M.n.map((p, i) => `<div><span><b>${p.f}</b><small>${p.t} 금화 ${p.g.toLocaleString()} · 강화석 ${p.s}</small></span><button class="btn" data-mn="${i}">받기</button></div>`).join("")}</div>` : ""}<div class="r2"><button class="btn" data-m="send">선물 보내기</button><button class="btn" data-m="get">선물 받기</button></div><div class="mls">${M.s.map((p, i) => `<div><span><b>${p.t}에게</b><small>${p.d}</small></span><button class="btn q" data-mc="${i}">다시 보내기</button></div>`).join("") || '<p class="mt">아직 보낸 선물이 없습니다.</p>'}</div>${bk("home")}`;
        if (v === "mailS") {
            let near = advNames().filter(n => n !== AD.name), tab = MB.tab, L = tab === "i" ? mGear() : [];
            let P = tab === "i" ? `<div class="mqk"><button data-mq="top">에픽·세트 모두</button><button data-mq="uni">유니크 모두</button><button data-mq="none">모두 풀기</button></div><div id="mInv">${L.map(i => { let c = advCell(i, i.s); if (advOn(i)) c = c.replace("</button>", "<u>입음</u></button>"); return MB.i.includes(i) ? c.replace('class="cell', 'class="cell pk') : c }).join("") || '<p class="mt">아직 장비가 없습니다.</p>'}</div>`
                : tab === "p" ? `<div class="gpl">${AD.pets.map((p, i) => `<button data-mp="${i}" class="${MB.pe.includes(p) ? "pk" : ""}"><span class="si">${icAt(1, 12 + p.sp)}</span><b style="color:${PC[p.q]}">${petN(p)}</b><small>${stTxt(PET[p.sp].k, petVal(p))}${AD.pet === i ? " · 데리고 있음" : ""}</small></button>`).join("")}${AD.eggs.map((g, i) => `<button data-me="${i}" class="${MB.eg.includes(g) ? "pk" : ""}"><span class="si">${icX("egg")}</span><b style="color:${PC[g.q]}">${PQ[g.q]} 알</b><small>${g.n}마리 남음</small></button>`).join("")}${AD.pets.length || AD.eggs.length ? "" : '<p class="mt">가진 펫과 알이 없습니다.</p>'}</div>` : `<div class="mgl">${mGems()}</div>`;
            return `<p class="mt"><b>누구에게 보낼까요?</b></p>${near.length ? `<div class="mto">${near.map(n => `<button data-mt="${advNames().indexOf(n)}">${advEsc(n)}</button>`).join("")}</div>` : ""}<input id="mTo" maxlength="8" placeholder="받는 사람 이름" autocomplete="off" aria-label="받는 사람 이름" value="${MB.t}"><div class="mtb">${[["i", "장비"], ["p", "펫 · 알"], ["g", "보석"]].map(([a, t]) => `<button data-mk="${a}" class="${tab === a ? "on" : ""}">${t}</button>`).join("")}</div>${P}<p class="mt">장비 <b id="mN">${MB.i.length}/${MAILMAX}</b></p><p id="mSel">${mSum()}</p><div class="r2"><label>금화<input id="mG" type="number" inputmode="numeric" min="0" max="${k.gold}" placeholder="0" value="${MB.g || ""}"><small>가진 것 ${k.gold.toLocaleString()}</small></label><label>강화석<input id="mS" type="number" inputmode="numeric" min="0" max="${AD.stone}" placeholder="0" value="${MB.s || ""}"><small>가진 것 ${AD.stone.toLocaleString()}</small></label></div><p class="er" id="ner" role="alert"></p><button class="btn big" data-m="go" id="mGo">${navigator.share ? "카톡으로 보내기" : "선물 만들기"}</button>${bk("mail")}`
        }
        if (v === "mailD") return `<p class="mt"><b>${x.t}에게 보낼 선물이 준비됐습니다</b></p><p id="mSel">${x.d}</p>${navigator.share ? `<button class="btn big" data-ms="${M.s.indexOf(x)}">카톡으로 보내기</button><div class="r2"><button class="btn q" data-mc="${M.s.indexOf(x)}">글 복사</button><button class="btn q" data-a="mail">우편함</button></div>` : `<button class="btn big" data-mc="${M.s.indexOf(x)}">글 복사</button>`}<p class="mt" id="mMsg" role="status">받는 사람은 카톡에 온 링크를 누르면 됩니다.</p><textarea id="mOut" readonly aria-label="선물 글">${advEsc(x.x)}</textarea>${bk("mail")}`;
        let p = giftIn && mDec(giftIn);
        return `<p class="mt"><b>선물 받기</b> · ${advEsc(AD.name)}</p>${p ? "" : '<p class="mt">카톡으로 받은 글을 통째로 복사해 붙여 넣으세요.</p>'}<textarea id="mIn" aria-label="받은 선물 글" placeholder="여기를 길게 눌러 붙여 넣기"${p ? " hidden" : ""}>${p ? giftIn : ""}</textarea><div id="mSel">${p ? `${p.f} → ${p.t}<br>${mList(p)}` : ""}</div><p class="er" id="ner" role="alert">${giftIn && !p ? "링크가 중간에 잘렸습니다. 카톡 글을 통째로 복사해 붙여 넣어 주세요." : ""}</p>${p ? '<button class="btn big" data-m="take" id="mTk">선물 받기</button>' : '<div class="r2"><button class="btn q" data-m="paste">붙여넣기</button><button class="btn" data-m="take" id="mTk">선물 받기</button></div>'}${bk("mail")}`
    }
    var mKeep = () => { if (Dt("mTo")) MB.t = advEsc(Dt("mTo").value).trim().slice(0, 8), MB.g = Math.floor(advNum(Dt("mG").value, 0, 1e9, 0)), MB.s = Math.floor(advNum(Dt("mS").value, 0, 1e7, 0)) };
    var mRe = () => { mKeep(); mArm = 0; let y = Dt("menu").scrollTop, L = b => Dt("mbox").querySelector(b), v = L("#mInv,.gpl,.mgl"), t = v ? v.scrollTop : 0, c = v && (v.id || v.className); advMenu("mailS"); Dt("menu").scrollTop = y; v = L("#mInv,.gpl,.mgl"); if (v && (v.id || v.className) === c) v.scrollTop = t };
    async function mRead() { let t = await navigator.clipboard.readText(); if (!Dt("mIn")) return !1; Dt("mIn").value = t; Dt("mIn").dispatchEvent(new Event("input", {bubbles: !0})); return !!mDec(t) }
    Dt("mbox").addEventListener("click", async e => {
        let b = e.target.closest("button"); if (!b) return; let d = b.dataset, er = t => { let n = Dt("ner"); if (n) n.textContent = t; t && innerHeight < 480 && advNote(t) }; if (b.id !== "mGo") mArm = 0;
        if (d.a === "mail") { giftIn = ""; advMenu("mail") }
        if (d.mn) { let p = AD.mail.n.splice(+d.mn, 1)[0]; if (p) { k.gold += p.g; AD.stone += p.s; uo(); advSave(); ee("legend"); advMenu("mail"); stToast(`금화 ${p.g.toLocaleString()}, 강화석 ${p.s}개를 받았습니다`) } }
        if (d.ms) { let p = AD.mail.s[+d.ms]; try { await navigator.share({text: p.x}); let n = Dt("mMsg"); if (n) n.textContent = "보냈습니다." } catch (x) { if (x.name !== "AbortError") { let ok = await mCopy(p.x); advNote(ok ? "복사했습니다. 카톡에 붙여 넣으세요" : "아래 글을 길게 눌러 복사하세요") } } return }
        if (d.mc) { let p = AD.mail.s[+d.mc], ok = await mCopy(p.x); if (AD.view === "mail") advMenu("mailD", p); let n = Dt("mMsg"); if (n) n.textContent = ok ? "복사했습니다. 카톡 대화방에 붙여 넣어 보내세요." : "아래 글을 길게 눌러 복사하세요."; ok && advNote("복사했습니다. 카톡에 붙여 넣으세요") }
        if (d.mt) { mKeep(); MB.t = advNames()[+d.mt]; Dt("mTo").value = MB.t }
        if (d.mk && MB) { MB.tab = d.mk; return mRe() }
        if (d.mq && MB) { let q = d.mq; if (q === "none") MB.i = []; else { let L = mGear().filter(i => !advOn(i) && !MB.i.includes(i) && (q === "top" ? i.q >= 3 : i.q === 2)), room = MAILMAX - MB.i.length; if (L.length > room) advNote(`한 번에 ${MAILMAX}개까지라 ${room}개만 골랐습니다`); MB.i.push(...L.slice(0, room)) } return mRe() }
        if (d.mp && MB) { let p = AD.pets[+d.mp], at = MB.pe.indexOf(p); at >= 0 ? MB.pe.splice(at, 1) : MB.pe.push(p); return mRe() }
        if (d.me && MB) { let p = AD.eggs[+d.me], at = MB.eg.indexOf(p); at >= 0 ? MB.eg.splice(at, 1) : MB.eg.push(p); return mRe() }
        if (d.mg && MB) { let a = d.mg, n = d.mv === "all" ? AD.gem[a] : (MB.gm[a] || 0) + +d.mv; MB.gm[a] = po(n, 0, AD.gem[a] || 0); return mRe() }
        if (b.classList.contains("cell") && MB) { let i = advFind(d.id), at = MB.i.indexOf(i); if (!i) return; if (at >= 0) MB.i.splice(at, 1); else if (MB.i.length >= MAILMAX) return advNote(`한 번에 ${MAILMAX}개까지 보냅니다`); else MB.i.push(i); b.classList.toggle("pk", at < 0); Dt("mN").textContent = MB.i.length + "/" + MAILMAX; Dt("mSel").innerHTML = mSum(); Dt("mGo").textContent = navigator.share ? "카톡으로 보내기" : "선물 만들기"; return }
        if (d.m === "send") { MB = {t: "", g: 0, s: 0, i: [], pe: [], eg: [], gm: {}, tab: "i"}; advMenu("mailS") }
        if (d.m === "get") { giftIn = ""; advMenu("mailG"); try { let t = await navigator.clipboard.readText(); if (Dt("mIn") && !Dt("mIn").value && mDec(t)) { Dt("mIn").value = t; Dt("mIn").dispatchEvent(new Event("input", {bubbles: !0})) } } catch { } return }
        if (d.m === "held") { let n = mHeld(); advSave(); uo(); n && ee("item"); advMenu("mail"); return advNote(n ? `${n}개를 가방에 넣었습니다` : T.bag.length >= bagMax() ? "가방이 가득 찼습니다. 먼저 비워 주세요" : "지금 직업이 쓸 수 없는 무기입니다") }
        if (d.m === "go") {
            mKeep(); er(""); if (!MB.t) return er("받는 사람 이름을 넣어 주세요"); if (!mAny(MB)) return er("보낼 것을 골라 주세요"); if (MB.g > k.gold) return er("금화가 모자랍니다"); if (MB.s > AD.stone) return er("강화석이 모자랍니다"); for (let a in MB.gm) if (MB.gm[a] > (AD.gem[a] || 0)) return er("보석이 모자랍니다");
            if (MB.i.some(advOn) && mArm !== 1) { mArm = 1; b.textContent = "벗어서 보내기"; return er("지금 입고 있는 장비가 들어 있습니다. 맞으면 한 번 더 누르세요.") } mArm = 0;
            let p = {id: advId(), f: AD.name, t: MB.t, g: MB.g, s: MB.s, i: MB.i, pe: MB.pe, eg: MB.eg, gm: MB.gm}, c = mEnc(p); if (!mDec(c)) return er("선물을 만들지 못했습니다. 장비를 조금 줄여 다시 해 주세요."); let S = new Set(MB.i), rec = {t: p.t, d: mList(p), c, x: mText(p, c)};
            T.bag = T.bag.filter(i => !S.has(i)); for (let s of SLOTS) if (S.has(T.eq[s])) T.eq[s] = null;
            if (MB.pe.length) { let now = AD.pets[AD.pet]; AD.pets = AD.pets.filter(x => !MB.pe.includes(x)); AD.pet = AD.pets.indexOf(now); if (AD.pet < 0 && AD.pets.length) AD.pet = 0; petMesh() } AD.eggs = AD.eggs.filter(x => !MB.eg.includes(x)); for (let a in MB.gm) AD.gem[a] -= MB.gm[a];
            ne = advStat(T.eq); T.hp = Math.min(T.hp, ne.hp); advDress(Xe.k, T.eq); k.gold -= p.g; AD.stone -= p.s; AD.mail.s.unshift(rec); AD.mail.s.length = Math.min(20, AD.mail.s.length); bagDirty = 1; MB = null; uo(); advSave(); ee("item"); advMenu("mailD", rec); if (navigator.share) try { await navigator.share({text: rec.x}); let n = Dt("mMsg"); if (n) n.textContent = "보냈습니다. 받는 사람은 링크를 누르면 됩니다." } catch { }
        }
        if (d.m === "paste") { try { await mRead() || er("복사한 글에 선물이 없습니다. 카톡 글을 길게 눌러 전체를 복사해 주세요.") } catch { er("위 칸을 길게 눌러 붙여 넣어 주세요") } }
        if (d.m === "take") {
            let t = Dt("mIn").value, p = mDec(t); er(""); if (!p) return er(/ADVG/.test(t) ? "글이 중간에 잘렸습니다. 카톡에서 전체 보기를 누른 뒤 통째로 복사하거나, 링크를 눌러 주세요." : "선물 글이 아닙니다. 카톡으로 받은 글을 통째로 붙여 넣어 주세요."); if (!mAny(p)) return er("게임이 옛 판이라 읽지 못했습니다. 게임을 완전히 닫았다가 다시 열어 주세요."); if (AD.mail.r.includes(p.id)) return er("이미 받은 선물입니다. 가방이나 우편함 보관함을 봐 주세요.");
            let n = mPut(p.i), left = p.i.length - n, msg = p.pe.map(petGet).filter(Boolean); AD.eggs = AD.eggs.concat(p.eg).slice(0, 50); for (let a in p.gm) AD.gem[a] = (AD.gem[a] || 0) + p.gm[a]; if (left) msg.push(`${left}개는 우편함 보관함에 두었습니다. ${T.bag.length >= bagMax() ? "가방을 비운 뒤 꺼내세요." : "다른 직업 무기는 그 직업으로 바꾼 뒤 꺼내세요."}`);
            giftIn = ""; k.gold += p.g; AD.stone += p.s; AD.mail.r.push(p.id); AD.mail.r = AD.mail.r.slice(-300); bagDirty = 1; uo(); advSave(); ee(p.i.some(i => i.q >= 3) || p.pe.length ? "legend" : "item"); Dt("mbox").innerHTML = `<p class="mt"><b>${p.f}의 선물을 받았습니다</b></p><p id="mSel">${mList(p)}</p>${msg.map(x => `<p class="mt">${x}</p>`).join("")}<div class="r2 mls"><button class="btn" data-a="eq">가방에서 보기</button><button class="btn q" data-a="mail">우편함</button></div>`
        }
    });
    Dt("mbox").addEventListener("input", e => { if (e.target.id === "mIn") { let p = mDec(e.target.value); Dt("mSel").innerHTML = p ? `${p.f} → ${p.t}<br>${mList(p)}` : ""; Dt("ner").textContent = ""; mArm = 0 } });

