import re,hashlib,pathlib,sys,json
R=pathlib.Path('/home/claude/adv')
def run(P,css=None,rx=None):
    g=(R/'dist/site/game.js').read_text(); h=(R/'dist/site/index.html').read_text(); miss=json.loads((R/'남은 원본 수정.json').read_text())
    for a,b in P:
        assert g.count(a)==1,(a[:80],g.count(a)); g=g.replace(a,b); hit=0
        for p in (R/'game').glob('*.js'):
            s=p.read_text()
            if s.count(a)==1: p.write_text(s.replace(a,b)); hit=1; break
        if not hit: miss.append([a,b])
    if css: 
        mark='.mls{display:grid'; p=R/'game/page.css'; s=p.read_text(); assert s.count(mark)==1 and h.count(mark)==1; p.write_text(s.replace(mark,css+mark)); h=h.replace(mark,css+mark)
    (R/'남은 원본 수정.json').write_text(json.dumps(miss,ensure_ascii=False,indent=1))
    old=re.search(r'game\.js\?v=(\w+)',h)[1]; ver=hashlib.md5((g+h).encode()).hexdigest()[:8]
    for n,s in (('game.js',g),('index.html',h),('sw.js',(R/'dist/site/sw.js').read_text())): (R/'dist/site'/n).write_text(s.replace(old,ver))
    print(old,ver,'원본 미반영',len(miss))
