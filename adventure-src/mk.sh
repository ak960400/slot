T=/tmp/claude-0/s/672719909810/scratchpad; rm -rf $T/www/sim; cp -r /home/claude/adv/dist/site $T/www/sim; python3 - $T <<'P'
import sys,re
T=sys.argv[1]; g=open(T+'/www/sim/game.js').read(); b=open('/home/claude/adv/game/09_boot.js').read(); hook=re.search(r'/\*DEV\*/(.*)',b)[1]
i=g.rindex('})();'); open(T+'/www/sim/game.js','w').write(g[:i]+hook+'\n'+g[i:])
P
