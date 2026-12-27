# 모든 조각은 한 곳에 이어 붙으므로 맨 바깥 이름이 겹치면 조용히 덮어쓴다. 겹치는 이름을 찾는다
import re, sys
from pathlib import Path
G = Path(__file__).resolve().parent.parent / "game"
def names(t):
    """맨 바깥(들여쓰기 4칸) 선언의 이름. 괄호 깊이 0의 쉼표 뒤 이름도 센다"""
    out = []
    for m in re.finditer(r"^    (?:async )?function (\w+|\$\w*)", t, re.M): out.append(m.group(1))
    for m in re.finditer(r"^    (?:var|let|const) ", t, re.M):
        i = m.end(); d = 0; want = 1; q = ""; n = len(t); prev = ""
        while i < n:
            c = t[i]
            if q:
                if c == "\\": i += 2; continue
                if q == "`" and c == "$" and t[i + 1:i + 2] == "{":      # 템플릿 안의 식은 건너뛴다
                    e = 1; i += 2
                    while i < n and e: e += {"{": 1, "}": -1}.get(t[i], 0); i += 1
                    continue
                if c == q: q = ""
                i += 1; continue
            if want and (k := re.match(r"\s*([\w$]+)", t[i:i + 80])): out.append(k.group(1)); i += k.end(); want = 0; continue
            if c in "\"'`": q = c
            elif t.startswith("//", i): i = t.find("\n", i); continue
            elif c == "/" and prev in "(,=:[!&|?{};>" and (k := re.match(r"/(?:\\.|\[(?:\\.|[^\]\\])*\]|[^/\\\n])+/\w*", t[i:i + 400])): i += k.end(); prev = "/"; continue
            elif c in "([{": d += 1
            elif c in ")]}": d -= 1
            elif c == "," and d == 0: want = 1
            elif c == ";" and d == 0: break
            elif c == "\n" and d <= 0 and prev not in ",=+&|?:": break
            if not c.isspace(): prev = c
            i += 1
    return set(out)
A = {p.name: names(p.read_text(encoding="utf8")) for p in sorted(G.glob("*.js"))}; bad = 0; seen = {}
for f, S in A.items():
    for n in S:
        if n in seen: bad += 1; print("겹침", n, seen[n], f)
        seen[n] = f
print("이름", len(seen), "개, 겹침", bad)
