    /* ===== 자랑 카드 ===== */
    var bragBusy = 0;
    async function advBrag(i) { if (bragBusy) return; bragBusy = 1; AD.blob = null; try { await bragMake(i) } catch (e) { console.error(e); advNote("자랑 카드를 만들지 못했습니다. 다시 눌러 주세요") } bragBusy = 0 }
    async function bragMake(i) {
        advNote("자랑 카드를 만드는 중"); await new Promise(r => setTimeout(r, 40)); try { await Promise.race([document.fonts.load('40px "Black Han Sans"', "DREADNIGHT 전투력" + AD.name + CLS[T.cls].n + (i ? i.n : "") + "0123456789,+"), new Promise(r => setTimeout(r, 2500))]) } catch { } let sheet = null; if (i) try { sheet = await icLoad(i.q) } catch { }
        let W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H; let g = c.getContext("2d"), col = i ? advCol(i) : "#ffc658", eq = {...T.eq}; if (i && usable(i)) eq[i.s] = i; g.fillStyle = "#0c0608"; g.fillRect(0, 0, W, H);
        if (!await t3Shot(g, 1080, 930, i ? t3Aura(col, 1.1) : t3Gear())) bragOld(g, W, H, col, eq, i);
        { let G = g.createLinearGradient(0, 0, 0, 930); G.addColorStop(0, "#0c0608d0"); G.addColorStop(.16, "#0c060800"); G.addColorStop(.72, "#0c060800"); G.addColorStop(1, "#0c0608"); g.fillStyle = G; g.fillRect(0, 0, W, 931) }
        if (sheet) { let n = ICELL[i.s === "w" ? "w" + i.wt : i.s], z = sheet.width / 4, x = W - 300, y = 590, q = 230; g.fillStyle = "#0a0507"; g.fillRect(x, y, q, q); g.drawImage(sheet, n % 4 * z, (n >> 2) * z, z, z, x, y, q, q); g.strokeStyle = col; g.lineWidth = 6; g.shadowColor = col; g.shadowBlur = 30; g.strokeRect(x, y, q, q); g.shadowBlur = 0 }
        g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(18, 18, W - 36, H - 36); g.textAlign = "left"; let F = (s, f = '"Black Han Sans"') => g.font = `${s}px ${f},"Noto Sans KR",sans-serif`;
        g.fillStyle = "#ffe3bd"; F(46); g.fillText("DREADNIGHT", 56, 92); g.textAlign = "right"; F(40); g.fillText(`${AD.name}  ${CLS[T.cls].n} ${T.lv}`, W - 56, 92); g.fillStyle = "rgba(10,5,8,.82)"; g.fillRect(44, 850, W - 88, H - 894); g.textAlign = "left";
        if (i) { g.fillStyle = col; F(72); g.fillText(i.n + (i.e ? " +" + i.e : ""), 80, 940, W - 160); g.fillStyle = "#c4a794"; F(34, '"Noto Sans KR"'); g.fillText(`${advGrade(i)} ${zf[i.s]}   레벨 ${i.lv}   옵션 품질 ${i.ql}`, 80, 994, W - 160); let y = 1052, L = [...Object.entries(i.base).map(([a, v]) => [stTxt(a, v), "#f6e7d8"]), ...i.o.map(o => [`${stTxt(o.k, o.v)}${o.x2 ? "  폭주 ×2" : o.t >= 97 ? "  최고" : ""}`, o.x2 ? "#ff9a3a" : o.t >= 90 ? "#ffe27a" : "#cfe0ff"])]; g.font = '600 38px "Noto Sans KR",sans-serif'; L.forEach(([t, cc], n) => { g.fillStyle = cc; g.fillText(t, n % 2 ? 560 : 80, y + (n >> 1) * 54, 440) }); y += Math.ceil(L.length / 2) * 54 + 8; g.fillStyle = col; g.font = '700 32px "Noto Sans KR",sans-serif'; g.fillText(i.ep ? fxTxt(i) : i.q === 4 ? `${SETS[i.set].n} 세트 ${Math.min(SETFULL, advSets(eq)[i.set])}/${SETFULL} 착용` : "", 80, y, W - 160) }
        else { g.fillStyle = "#ffc658"; F(86); g.fillText("전투력 " + ne.pw.toLocaleString(), 80, 950, W - 160); g.font = '600 32px "Noto Sans KR",sans-serif'; SLOTS.forEach((s, n) => { let x = T.eq[s]; g.fillStyle = x ? advCol(x) : "#6a5a52"; g.fillText(`${zf[s]}  ${x ? x.n + (x.e ? " +" + x.e : "") : "없음"}`, n % 2 ? 560 : 80, 1020 + (n >> 1) * 54, 440) }) }
        // 파일을 먼저 다 만든 뒤에 화면을 연다: 누르자마자 바로 보낼 수 있어야 휴대폰이 공유 창을 열어 준다
        let u = c.toDataURL("image/jpeg", .9), b = atob(u.slice(u.indexOf(",") + 1)), a = new Uint8Array(b.length); for (let n = 0; n < b.length; n++) a[n] = b.charCodeAt(n);
        AD.blob = new Blob([a], {type: "image/jpeg"}); Dt("bragI").src = u; Dt("bragT").textContent = ""; Dt("brag").hidden = !1; Dt("note").className = ""
    }
    // 보내기: 공유 창 -> 그림 복사 -> 저장 순서로 되는 것을 쓴다. 어떻게 됐는지 꼭 말해 준다
    Dt("bragS").onclick = async () => {
        let say = t => Dt("bragT").textContent = t, hold = "그림을 길게 누르면 저장하거나 보낼 수 있습니다."; if (!AD.blob) return say("카드를 만드는 중입니다. 잠시 뒤에 다시 눌러 주세요.");
        let f = new File([AD.blob], "dreadnight.jpg", {type: "image/jpeg"}), can = !1; try { can = !!navigator.share && !!navigator.canShare && navigator.canShare({files: [f]}) } catch { }
        if (can) try { await navigator.share({files: [f]}); return say("") } catch (e) { if (e && e.name === "AbortError") return say("") }
        if (/KAKAOTALK|NAVER\(|Instagram|FBAN|FBAV|; wv\)/i.test(navigator.userAgent)) return say("이 앱 안에서는 바로 보낼 수 없습니다. " + hold);
        let cp = !1; try { if (navigator.clipboard && window.ClipboardItem) { let g = await createImageBitmap(AD.blob), c = document.createElement("canvas"); c.width = g.width; c.height = g.height; c.getContext("2d").drawImage(g, 0, 0); await navigator.clipboard.write([new ClipboardItem({"image/png": new Promise(r => c.toBlob(r, "image/png"))})]); cp = !0 } } catch { }
        if (cp) return say("그림을 복사했습니다. 카톡 대화창에 붙여 넣으세요.");
        let a = document.createElement("a"), u = URL.createObjectURL(f); a.href = u; a.download = f.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 6e4); say("사진으로 저장했습니다. 안 보이면 " + hold)
    };
    Dt("bragX").onclick = () => { Dt("brag").hidden = !0; Dt("bragT").textContent = "" };
    // 새 장면을 못 그리는 기기에서만 쓰는 옛 그림
    function bragOld(g, W, H, col, eq, i) {
        advDoll(T.cls); let R = advTRget(), kn = Yo.hero(T.cls); advDress(kn, eq); kn.play("Idle"); kn.update(.4); kn.obj.rotation.y = .35; advDK.obj.visible = !1; advDS.add(kn.obj); let bg0 = advDS.background; advDS.background = null; R.setPixelRatio(1); R.setSize(1080, 900, !1); R.setClearColor(0, 0); R.setViewport(0, 0, 1080, 900); advDollCam(1.2); R.render(advDS, advDC); g.drawImage(R.domElement, 0, i ? 40 : 90, 1080, 900); advDS.remove(kn.obj); advDK.obj.visible = !0; advDS.background = bg0
    }
