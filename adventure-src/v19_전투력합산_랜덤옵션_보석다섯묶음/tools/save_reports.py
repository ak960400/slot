# 조사원 보고서를 대화 원본 기록에서 꺼내 조사_1225 폴더에 저장한다
# 쓰는 법: python save_reports.py <대화.jsonl> <저장 폴더>
import json, os, re, sys
src, dst = sys.argv[1], sys.argv[2]
N = {'ae38ee6f0c217db07': '1_초보아이_사용시험', 'ad4437916e3020cd3': '2_아빠_가방시험', 'af57f7b3254091bc5': '3_고수_성장점검',
     'a7529f800a0a86201': '4_다른게임_가방과비교', 'a8de6f3733283f420': '5_다른게임_성장구조', 'a9a1ea9905bb9b371': '6_시작화면_홈화면',
     'a1ecde3cb84048553': '7_아이온와우_장비체계', 'a7f50c3fbd15e341f': '8_파밍게임_장비재미', 'aceea17369aec7595': '9_재료와_콘텐츠'}
os.makedirs(dst, exist_ok=True)
best = {}


def texts(o):
    if isinstance(o, dict):
        for v in o.values():
            yield from texts(v)
    elif isinstance(o, list):
        for v in o:
            yield from texts(v)
    elif isinstance(o, str):
        yield o


for line in open(src, encoding='utf-8', errors='replace'):
    if '<agent-message from=' not in line:
        continue
    try:
        o = json.loads(line)
    except Exception:
        continue
    for t in texts(o):
        for m in re.finditer(r'<agent-message from="(\w+)">\n(.*?)</agent-message>', t, re.S):
            i, b = m[1], m[2]
            if i in N and 'The report follows:' in b:
                b = b.split('The report follows:', 1)[1].strip('\n')
                b = re.sub(r'^  ', '', b, flags=re.M)
                if len(b) > len(best.get(i, '')):
                    best[i] = b
for i, n in N.items():
    if i in best:
        open(os.path.join(dst, n + '.md'), 'w', encoding='utf-8').write(best[i])
    print(n, len(best.get(i, '')))