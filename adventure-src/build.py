# -*- coding: utf-8 -*-
"""어드벤쳐월드 빌드: python build.py [dev]
game/*.js 를 이어 dist/site/ 를 만든다. dev 를 붙이면 시험 훅(window.__adv)이 들어간다. 배포는 dev 없이."""
import re, sys, json, glob, shutil, pathlib, hashlib
R = pathlib.Path(__file__).resolve().parent; S = R / 'dist/site'; DEV = 'dev' in sys.argv
rd = lambda p: (R / p).read_text(encoding='utf-8')
shutil.rmtree(S, ignore_errors=True); (S / 'm').mkdir(parents=True); (S / 'ic').mkdir()
JS = ['00_three', '01_world', '01b_map', '02_actors', '03_fx', '04_audio', '05_items', '06_gear', '07a_setup', '07_main', '07b_player', '07c_mobs', '08_play', '08b_ui', '09_boot']
js = '\n'.join(rd(f'game/{n}.js') for n in JS)
js = js.replace('/*DEV*/', '') if DEV else re.sub(r'/\*DEV\*/.*', '', js)
assert DEV or '__adv' not in js
for f in glob.glob(str(R / 'models/*.glb')): shutil.copy(f, S / 'm')
for f in glob.glob(str(R / 'icons/*.webp')): shutil.copy(f, S / 'ic')
for f in ['manifest.webmanifest', 'icon-192.png', 'icon-512.png']: shutil.copy(R / 'static' / f, S)
ver = hashlib.md5((js + rd('game/page.css') + ''.join(hashlib.md5(p.read_bytes()).hexdigest() for d in ('m', 'ic') for p in sorted((S / d).iterdir()))).encode()).hexdigest()[:8]
js = js.replace('.glb?v=1', f'.glb?v={ver}').replace('var ICV = 1', f'var ICV = "{ver}"')
(S / 'game.js').write_text(js, encoding='utf-8', newline='\n')

p = rd('src/page.html'); p = p[p.index('<title>'):p.index('</body>')]
def rep(a, b):
    global p
    assert p.count(a) == 1, (p.count(a), a[:60]); p = p.replace(a, b)
rep('<title>용암 갱도</title>', '<title>어드벤쳐월드</title>'); p = re.sub(r'<meta name="claude:[^>]*>\n?', '', p)
rep('<h1>용암 갱도</h1>', '<h1>어드벤쳐<br> 월드</h1>'); p = re.sub(r'<p id="how">.*?</button>', '<div id="mbox"></div>', p, flags=re.S)
rep('<div class="g">금화 <span id="gold">0</span></div>', '<div class="g"><span>금화 <b id="gold">0</b></span><span>강화석 <b id="hst">0</b></span><span>보석 <b id="hgm">0</b></span></div><div id="flr"></div><div id="buf"></div>')
rep('<div id="boss" hidden>용암 거인 그롬벡', '<canvas id="mm" aria-label="작은 지도"></canvas><div id="boss" hidden><span id="bnm"></span>')
a = p.index('<button class="sk" id="b_whirl"'); b = p.index('<button class="sk" id="b_pot"')
p = p[:a] + ''.join(f'<button class="sk" id="b_s{i}" aria-label="스킬 {i+1}"><span class="si"></span><span></span></button>' for i in range(3)) + p[b:]
X = '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path d="M5 5l14 14M19 5L5 19"/></svg>'
a = p.index('<div id="bag"'); b = p.index('<script>/*CODE*/')
T = [('bag', '가방'), ('stat', '능력치'), ('skill', '스킬'), ('gem', '보석'), ('shop', '상점'), ('pet', '펫'), ('book', '도감'), ('conf', '설정')]
p = p[:a] + f'''<div id="bag" hidden><div id="dw"><div id="colL" class="col"></div><div id="doll" aria-label="내 캐릭터. 밀면 돌아가고, 몸을 만지면 그 부위 장비가 보입니다"></div><div id="colR" class="col"></div><div id="pw"></div><button class="btn q" data-a="bragAll" id="ba">내 캐릭터 자랑</button></div>
<div id="side"><div id="sh"><div id="tabs">{''.join(f'<button data-t="{k}">{n}</button>' for k, n in T)}</div><button class="ib" id="bagX" aria-label="닫기">{X}</button></div><div id="purse"></div><div id="pane"></div></div>
<div id="tip" hidden><div class="tc"><button class="ib" id="tipX" aria-label="닫기">{X}</button><div id="tipB" class="it"></div></div></div></div>
<div id="note" role="status"></div><div id="flash"></div>
<div id="brag" class="lay" hidden><div><img id="bragI" alt="자랑 카드"><p id="bragT" role="status"></p><div class="row"><button class="btn" id="bragS">보내기</button><button class="btn q" id="bragX">닫기</button></div></div></div>
'''
rep('<div id="off" class="it" hidden>', '<button id="autoB" aria-pressed="false"><b>AUTO</b><span id="autoT">자동 사냥</span></button><div id="off" class="it" hidden>')
rep('금화의 20%를 잃고 이 구역 입구에서 다시 시작합니다.', '금화의 10%를 잃고 앞 방에서 다시 시작합니다.')
rep('<button class="btn" id="rev">부활</button>', '<div class="row"><button class="btn" id="rev">부활</button><button class="btn q" id="home2">처음 화면</button></div>')
p = re.sub(r'<button class="btn" id="deep"></button>.*?</p>', '<p id="winA" class="g"></p><button class="btn" id="deep"></button><div class="row"><button class="btn q" id="again">같은 층 다시</button><button class="btn q" id="home">처음 화면</button></div>', p, flags=re.S)
p = p.replace('#dead,#win,#bag{', '#dead,#win,#brag{').replace(':is(#hud,#pad,#btns,#top,#stick)', ':is(#hud,#pad,#btns,#top,#stick,#autoB)').replace('#hud,#pad,#btns,#top,#stick{visibility:hidden}', '#hud,#pad,#btns,#top,#stick,#autoB{visibility:hidden}')
p = p.replace('max-aspect-ratio:4/5', 'max-aspect-ratio:1/1')
i = p.rindex('</style>'); p = p[:i] + rd('game/page.css') + p[i:]
e = p.index('</style>', i) + 8
head = '<meta charset="utf-8">' + rd('src/gate.html') + '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="theme-color" content="#160705"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png"><style>[hidden]{display:none!important}</style>'
sw = '' if DEV else '<script>if("serviceWorker"in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}))</script>'
(S / 'index.html').write_text(f'<!doctype html><html lang="ko"><head>{head}{p[:e]}</head><body>{p[e:]}<script src="game.js?v={ver}"></script>{sw}</body></html>', encoding='utf-8', newline='\n')
core = ['./', './index.html', f'./game.js?v={ver}', './manifest.webmanifest', './icon-192.png', './icon-512.png'] + [f'./{d}/{q.name}?v={ver}' for d in ('m', 'ic') for q in sorted((S / d).iterdir())]
s = re.sub(r"const CACHE=.*?;", lambda m: f"const CACHE='advworld-{ver}',CORE={json.dumps(core)};", rd('static/sw.js'), count=1)
(S / 'sw.js').write_text(s, encoding='utf-8', newline='\n')
print('완료', ver, 'dev' if DEV else '배포용', f'{sum(q.stat().st_size for q in S.rglob("*") if q.is_file())/1e6:.1f}MB')
