# 찍은 그림 한 장으로 모으기: sheet.py 결과.png 높이 이름...
import sys; from PIL import Image
D='/tmp/claude-0/s/202194729236/scratchpad/'; H=int(sys.argv[2]); L=[Image.open(D+n+'.png').convert('RGB') for n in sys.argv[3:]]
L=[i.resize((i.width*H//i.height,H)) for i in L]; rows=[[]]; w=0
for i in L:
    if w+i.width>1900 and rows[-1]: rows.append([]); w=0
    rows[-1].append(i); w+=i.width+6
S=Image.new('RGB',(max(sum(i.width+6 for i in r) for r in rows),(H+6)*len(rows)))
for y,r in enumerate(rows):
    x=0
    for i in r: S.paste(i,(x,y*(H+6))); x+=i.width+6
S.save(D+sys.argv[1]+'.png')
