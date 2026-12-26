# 한 번만: 아이템 비교 화면, 자랑하기 고치기 (2026-12-24)
from pathlib import Path
G = Path(__file__).resolve().parent.parent / 'game'
def run(f, L):
    p = G / f; s = p.read_text(encoding='utf8')
    for a, b in L: assert s.count(a) == 1, (f, s.count(a), a[:70]); s = s.replace(a, b)
    p.write_text(s, encoding='utf8', newline='\n')

CMP = r'''    // 비교: 왼쪽은 입고 있는 것, 오른쪽은 고른 것. 같은 능력치를 한 줄에 나란히 놓는다
    function cmpHtml(i, c, small) {
        let p = ip(i), e = p - ne.pw, A = c.st || {}, B = i.st || {}, K = Object.keys(lm).filter(a => A[a] || B[a]), F = (a, v) => v ? "+" + Math.round(v).toLocaleString() + lm[a][1] : "없음";
        let card = (x, t, cl) => `<div class="cc ${cl}" style="--q:${advCol(x)}"><em>${t}</em>${small ? "" : `<span class="cell q${x.q}${x.an ? " an" : ""}" style="--q:${advCol(x)}">${icItem(x)}</span>`}<b>${x.n}${x.e ? " +" + x.e : ""}</b><small>${advGrade(x)} · 레벨 ${x.lv}</small></div>`;
        let ef = x => (x.ep ? `<p class="fx">${fxTxt(x)}</p>` : "") + (x.q === 4 ? `<p class="fx">${SETS[x.set].n} 세트</p>` : "") || '<p class="none">특별한 효과 없음</p>';
        return `<div class="cmp${small ? " sm" : ""}"><strong class="cw">${small ? "" : "바꿔 입으면 "}전투력 <em class="${e >= 0 ? "up" : "dn"}">${e >= 0 ? "▲" : "▼"} ${Math.abs(e).toLocaleString()}</em></strong><div class="c2">${card(c, "입고 있는 것", "old")}${card(i, "새로 고른 것", "new")}</div>
        <div class="ct">${K.map(a => { let d = Math.round((B[a] || 0) - (A[a] || 0)); return `<p><span>${F(a, A[a])}</span><b>${lm[a][0]}</b><span class="${d > 0 ? "up" : d < 0 ? "dn" : ""}">${F(a, B[a])}<i>${d ? (d > 0 ? "▲" : "▼") + Math.abs(d).toLocaleString() : "같음"}</i></span></p>` }).join("")}</div>${small && !i.ep && !c.ep && i.q !== 4 && c.q !== 4 ? "" : `<div class="c2">${[c, i].map(x => `<div>${ef(x)}</div>`).join("")}</div>`}</div>`
    }
'''
run('88_ui.js', [
    ('    var ENP = [100, 100,', CMP + '    var ENP = [100, 100,'),
    ('H = `<div class="tw">${advHtml(i, c)}</div>', 'let vs = c && usable(i); H = `<div class="tw">${vs ? cmpHtml(i, c) : advHtml(i, c)}</div>'),
    ('${c ? `<details><summary>지금 낀 장비 보기</summary>${advHtml(c)}</details>` : ""}`', '${vs ? `<details><summary>옵션 범위와 세트 효과 자세히</summary><h4>새로 고른 것</h4>${advHtml(i)}<h4>입고 있는 것</h4>${advHtml(c)}</details>` : ""}`'),
])
run('60_main.js', [('Dt("offT").innerHTML = advHtml(i, on ? null : T.eq[i.s], 1)', 'Dt("offT").innerHTML = !on && T.eq[i.s] && usable(i) ? cmpHtml(i, T.eq[i.s], 1) : advHtml(i, on ? null : T.eq[i.s], 1)')])
run('94_brag.js', [
    ('    async function advBrag(i) {\n', '    var bragBusy = 0;\n    async function advBrag(i) { if (bragBusy) return; bragBusy = 1; AD.blob = null; try { await bragMake(i) } catch (e) { console.error(e); advNote("자랑 카드를 만들지 못했습니다. 다시 눌러 주세요") } bragBusy = 0 }\n    async function bragMake(i) {\n'),
    ("try { await document.fonts.load('40px \"Black Han Sans\"') } catch { }", "try { await Promise.race([document.fonts.load('40px \"Black Han Sans\"', \"어드벤쳐월드 전투력\" + AD.name + CLS[T.cls].n + (i ? i.n : \"\") + \"0123456789,+\"), new Promise(r => setTimeout(r, 2500))]) } catch { }"),
    ('Dt("bragI").src = c.toDataURL("image/jpeg", .9); Dt("brag").hidden = !1; Dt("note").className = ""; AD.blob = await new Promise(r => c.toBlob(r, "image/jpeg", .9))',
     '// 파일을 먼저 다 만든 뒤에 화면을 연다: 누르자마자 바로 보낼 수 있어야 휴대폰이 공유 창을 열어 준다\n        let u = c.toDataURL("image/jpeg", .9), b = atob(u.slice(u.indexOf(",") + 1)), a = new Uint8Array(b.length); for (let n = 0; n < b.length; n++) a[n] = b.charCodeAt(n);\n        AD.blob = new Blob([a], {type: "image/jpeg"}); Dt("bragI").src = u; Dt("bragT").textContent = ""; Dt("brag").hidden = !1; Dt("note").className = ""'),
])
p = G / '94_brag.js'; s = p.read_text(encoding='utf8'); a = s.index('    Dt("bragS").onclick'); b = s.index('    Dt("bragX").onclick')
s = s[:a] + r'''    // 보내기: 공유 창 -> 그림 복사 -> 저장 순서로 되는 것을 쓴다. 어떻게 됐는지 꼭 말해 준다
    Dt("bragS").onclick = async () => {
        let say = t => Dt("bragT").textContent = t, hold = "그림을 길게 누르면 저장하거나 보낼 수 있습니다."; if (!AD.blob) return say("카드를 만드는 중입니다. 잠시 뒤에 다시 눌러 주세요.");
        let f = new File([AD.blob], "adventure-world.jpg", {type: "image/jpeg"}), can = !1; try { can = !!navigator.share && !!navigator.canShare && navigator.canShare({files: [f]}) } catch { }
        if (can) try { await navigator.share({files: [f]}); return say("") } catch (e) { if (e && e.name === "AbortError") return say("") }
        if (/KAKAOTALK|NAVER\(|Instagram|FBAN|FBAV|; wv\)/i.test(navigator.userAgent)) return say("이 앱 안에서는 바로 보낼 수 없습니다. " + hold);
        let cp = !1; try { if (navigator.clipboard && window.ClipboardItem) { let g = await createImageBitmap(AD.blob), c = document.createElement("canvas"); c.width = g.width; c.height = g.height; c.getContext("2d").drawImage(g, 0, 0); await navigator.clipboard.write([new ClipboardItem({"image/png": new Promise(r => c.toBlob(r, "image/png"))})]); cp = !0 } } catch { }
        if (cp) return say("그림을 복사했습니다. 카톡 대화창에 붙여 넣으세요.");
        let a = document.createElement("a"), u = URL.createObjectURL(f); a.href = u; a.download = f.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 6e4); say("사진으로 저장했습니다. 안 보이면 " + hold)
    };
''' + s[b:]
p.write_text(s, encoding='utf8', newline='\n')
p = G / 'page.css'; s = p.read_text(encoding='utf8').rstrip('\n'); assert '.cmp' not in s
p.write_text(s + '''
#bragI{-webkit-touch-callout:default;user-select:auto;-webkit-user-select:auto;touch-action:auto;pointer-events:auto}#bragT{color:var(--gold);font-weight:700}
.cw{display:block;font-size:18px;padding-right:72px;min-height:44px}.cw em{display:inline!important;font-size:21px;font-style:normal}.c2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cc{border-radius:9px;padding:7px 8px 8px;text-align:center;background:#0d0605;border:2px solid #6a5a52;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0}.cc.new{border-color:#ffc658;background:#2a1808}.cc>em{display:block!important;margin:0!important;align-self:stretch;border-radius:5px;background:#4a3f3a;color:#fff;font:800 13px/1.7 'Noto Sans KR',sans-serif}.cc.new>em{background:#ffc658;color:#2a1404}.cc .cell{width:58px;height:58px;margin-top:4px}.cc b{color:var(--q);font-size:15px;line-height:1.25;word-break:keep-all}.cc small{font-size:12px;color:var(--dim)}
.ct{margin:8px 0}#tipB .ct p,#off .ct p{display:grid;grid-template-columns:1fr auto 1fr;gap:6px;align-items:center;margin:0;padding:5px 2px;border-bottom:1px solid #3a2620;font-size:15px;font-weight:700}.ct p>b{font-size:13px!important;font-weight:600!important;color:var(--dim);min-width:84px;text-align:center}.ct p>span:first-child{text-align:right;color:#cbbdb3}.ct i{font-style:normal;font-size:13px;margin-left:7px;opacity:.95}.c2 .fx{font-size:13px;margin:0!important;height:100%}
.cmp.sm .cw{font-size:15px;padding:0;min-height:0;margin-bottom:5px}.cmp.sm .cw em{font-size:17px}.cmp.sm .c2{gap:5px}.cmp.sm .cc{padding:4px}.cmp.sm .cc>em{font-size:11px}.cmp.sm .cc b{font-size:13px}#off .cmp.sm .ct p{font-size:13px;padding:2px 0;gap:3px}.cmp.sm .ct p>b{font-size:11px!important;min-width:56px}.cmp.sm .ct i{display:block;margin:0;font-size:11px;line-height:1.1}
''', encoding='utf8', newline='\n')
print('끝')
