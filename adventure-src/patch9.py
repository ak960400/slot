import sys,re; sys.path.insert(0,'/home/claude/adv')
from tune import run
C='''#bagX,#tipX{width:64px;height:54px;padding:4px 0 0;background:linear-gradient(#e2602a,#a8330e);border:2px solid #ffb07a;border-radius:10px;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;font:800 13px/1.1 sans-serif;box-shadow:0 2px 10px #0009}#bagX svg,#tipX svg{width:24px;height:24px;flex:none;stroke-width:4}#bagX::after,#tipX::after{content:"닫기"}#sh #bagX{margin:4px 6px 4px 4px}#tipB .tt{padding-right:72px}
'''
h=open('/home/claude/adv/dist/site/index.html').read(); i=h.rindex('</style>'); open('/home/claude/adv/dist/site/index.html','w').write(h[:i]+C+h[i:]); p='/home/claude/adv/game/page.css'; s=open(p).read(); open(p,'w').write(s.rstrip('\n')+'\n'+C)
run([('if (m.name === "hair" && K.cls0 === "k") m.visible = !eq.h; return }','return }'),
('sc = F[f].scene, R = advRM[k0] = {}; sc.updateMatrixWorld(!0);','sc = F[f].scene, R = advRM[k0] = {}; sc.scale.setScalar(1.14); sc.updateMatrixWorld(!0);'),
('Dt("tipX").onclick = () => advTip(null);','Dt("tipX").onclick = () => advTip(null); Dt("tip").addEventListener("click", e => { e.target === Dt("tip") && advTip(null) });')])
