import sys; sys.path.insert(0,'/home/claude/adv')
from tune import run
C='#tabs{min-width:0}#sh{padding-right:max(4px,env(safe-area-inset-right))}#sh #bagX{width:58px}@media(min-aspect-ratio:4/5) and (max-aspect-ratio:1/1){#menu h1{font-size:34px;line-height:1.15}#menu h1 br{display:none}}\n'
h=open('/home/claude/adv/dist/site/index.html').read(); i=h.rindex('</style>'); open('/home/claude/adv/dist/site/index.html','w').write(h[:i]+C+h[i:]); p='/home/claude/adv/game/page.css'; s=open(p).read(); open(p,'w').write(s+C); run([])
