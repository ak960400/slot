# 게임 묶기: python tools/build.py test | site
#  - game/ 조각을 이름순으로 이어 game.js 하나로 만든다
#  - 버전은 내용으로 정해지고, sw.js 오프라인 목록은 assets/ 를 보고 저절로 만들어진다
#  - 모델 목록(05_models.js)에 적힌 파일이 있는지, 권장 한도를 넘는지 검사한다
import sys, re, json, hashlib, shutil, struct
from pathlib import Path
R = Path(__file__).resolve().parent.parent; mode = sys.argv[1] if len(sys.argv) > 1 else 'test'; assert mode in ('test', 'site')
OUT = R / 'dist' / mode; G = R / 'game'; A = R / 'assets'
js = '\n'.join(p.read_text(encoding='utf8').rstrip('\n') for p in sorted(G.glob('*.js')))
js = js.replace('__HERO2__', ''.join(c for c in 'kmr' if (A / 'm' / f'hero2_{c}.glb').exists()))      # 새 입체 주인공
HOOK = 'window.__adv = {get T() { return T }, k, advDS, get advDC() { return advDC }, get advDK() { return advDK }, advDoll, get cast() { return cast }, SKF, GEM, skBtns, mEnc, mDec, petGet, advSave, AD, get ne() { return ne }, Me, HZ, Jo, STG, SETS, EP, POOL, ENV, MC, MODELS, ZL, ZO, Cn, CH, get MAP() { return MAP }, get LOCK() { return LOCK }, get Xo() { return Xo }, get Xe() { return Xe }, sn, qe, Pi, Qe, reqAt, advStat, advLoad, advOpts, advCalc, itUp, SK, BRATE, SKD, EFD, htAt, Tg, bagMax, advPick, advBest, evenE, packIt, advKill, gemAuto, CST, get admEl() { return admEl }, admOpen, admMain, SIXF, epCarve, csSet, csDraw, backOne, bkUp, advBrag, nextDo, trGo, raidGo, spGo, trialGo, openTab, actWin, skBest, tuRun, gDlg, gdClose, get TR() { return TR }, get TU() { return TU }, get advSel() { return advSel }, raidL, recF, swapCls, advTip, Ic, FL, bossRare, advDrop, cleanL, salvage, Lm, get BUF() { return BUF }, advData, advMake, advPw, goFloor, goHome, advSetAuto, setEq, zonePick, zoneSet, advMenu, advPickName, Qf, bossIn, ts, wave, tn, Ag, advBestEq, advDress, advOpen, Wg, Gg, retarget, RIGS, modelGet, mv, advFix, canAuto, GEAR, GEARG, ATTACH, advRM, Zo, Yo, th: {$t, Ai, Ne, pn}, ST, STA, STR, STALK, STW, SC, WAL, stBest, Mg, fxDrop, ee, stHush, firstClear, stPlay, stTown, stTalk, stAct, stOpen, stNext, stNext1, stFix, stDead, stSave, stWay, stReady, stPlace, PLACE, stLock, stPow, REQ, DD, qmOpen, swapCls, fi, get SY() { return SY }, get HR() { return HR }, get CU() { return CU }, XPH, petNew, petTab, skPts, ACH, acOpen, TIT, RFR, rfRoll, svGo, twGo, mrGo, abReq, HNT, CHL, SPD, wgOn, growRe, MY, mythMake, mythGrow, mythTry, myOk, btL, btAdd, idleGift, HACT, HVW, SETS, xpGo, ptSel, ptJoin, hSw, bossK() { let b = k.boss; b && ya(b, 1e12, {pr: 1, noLs: 1}) }, fxBoss, fxKill, PET, petFix, petVal, petPow, petMg, petHp, petGain, petXp, petMesh, petAct, petTodo, get petO() { return petO }, hatch, Zn, SMG, SMK, bmNew, bmMeet, gbRoll, keepLine, potUse, potN, mAdd, mtN, glbGet, shopTab, get advRr() { return advRr }, atkN: null, killAll() { for (let m of [...Me]) if (alive(m) && m.st !== "spawn") ya(m, 1e12, {pr: 1, noLs: 1}) }};'
if mode == 'test': i = js.rindex('requestAnimationFrame(Im)'); js = js[:i] + '(' + 'function () { ' + HOOK + ' }(), ' + 'requestAnimationFrame(Im))' + js[i + len('requestAnimationFrame(Im)'):]
page = (G / 'page.html').read_text(encoding='utf8').replace('/*CSS*/', (G / 'page.css').read_text(encoding='utf8'))
files = sorted(p for p in A.rglob('*') if p.is_file())
# --- 모델 검사 ---
# 주인공: 몸만 있으면 2만까지. 장비 조각을 전부 품은 파일은 켜진 것만 그리므로 6만5천까지
LIM = {'hero': (65000, 2000), 'boss': (15000, 2000), 'elite': (10000, 1000), 'mob': (6000, 500), 'env': (25000, 1000)}; IMG = {'hero': 2048, 'boss': 2048, 'elite': 1024, 'mob': 1024, 'env': 2048}
def glb(p):
    b = p.read_bytes(); n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n]); bs = 20 + n + 8; t = 0
    for m in j.get('meshes', []):
        for q in m['primitives']: t += j['accessors'][q['indices'] if 'indices' in q else q['attributes']['POSITION']]['count'] // 3
    w = 0
    for im in j.get('images', []):
        if 'bufferView' in im:
            from PIL import Image; import io
            v = j['bufferViews'][im['bufferView']]; o = bs + v.get('byteOffset', 0); w = max(w, *Image.open(io.BytesIO(b[o:o + v['byteLength']])).size)
    return t, len(b) // 1000, w
warn = []; used = set()
for key, f in re.findall(r'(\w+): \{file: "(\w+)"', re.sub(r'(?m)^\s*//.*$', '', (G / '05_models.js').read_text(encoding='utf8'))):
    p = A / 'm' / (f + '.glb'); used.add(f)
    if not p.exists(): warn.append(f'{key}: {f}.glb 없음 (게임에서는 대체 모델이 나옴)'); continue
    kind = 'hero' if key.startswith('hero') else 'env' if key.startswith('env') else 'boss' if key.endswith('boss') else 'elite' if re.search('knight|brute', key) else 'mob'
    t, kb, w = glb(p); a, b = LIM[kind]
    if t > a or kb > b or w > IMG[kind]: warn.append(f'{key}: 삼각형 {t} / {a}, {kb}KB / {b}KB, 그림 {w} / {IMG[kind]}')
# --- 버전, 파일 쓰기 ---
h = hashlib.sha1((js + page).encode()); [h.update(p.read_bytes()) for p in files]; ver = h.hexdigest()[:8]
if OUT.exists():
    for p in OUT.iterdir():
        if p.name in ('view.html', 'view.js'): continue
        shutil.rmtree(p) if p.is_dir() else p.unlink()
OUT.mkdir(parents=True, exist_ok=True)
(OUT / 'game.js').write_text(js.replace('__VER__', ver), encoding='utf8', newline='\n'); (OUT / 'index.html').write_text(page.replace('__VER__', ver), encoding='utf8', newline='\n')
for p in files: q = OUT / p.relative_to(A); q.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(p, q)
for p in (R / 'static').iterdir(): p.name != 'sw.js' and shutil.copy2(p, OUT / p.name)
core = ['./', './index.html', f'./game.js?v={ver}', './manifest.webmanifest', './icon-192.png', './icon-512.png'] + [f'./{p.relative_to(A).as_posix()}?v={ver}' for p in files]
sw = (R / 'static/sw.js').read_text(encoding='utf8'); sw, n = re.subn(r"const CACHE='[^']*',CORE=\[.*?\];", lambda _: f"const CACHE='advworld-{ver}',CORE={json.dumps(core)};", sw, flags=re.S); assert n == 1
mode == 'test' and shutil.copy2(R / 'tools/sim.js', OUT / 'sim.js')
(OUT / 'sw.js').write_text(sw, encoding='utf8', newline='\n')
out = (OUT / 'game.js').read_text(encoding='utf8'); assert '__VER__' not in out and ('__adv' in out) == (mode == 'test')
print(mode, ver, f'game.js {len(out) // 1000}KB, 파일 {len(core)}개, 전체 {sum(p.stat().st_size for p in OUT.rglob("*") if p.is_file()) // 1000}KB'); print('\n'.join(warn) or '모델 한도 이상 없음')
