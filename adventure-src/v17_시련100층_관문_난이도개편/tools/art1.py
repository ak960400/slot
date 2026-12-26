# 개편 1차 그림 줄이기: 새그림 폴더의 원본 -> assets/a, static 아이콘
from PIL import Image
from pathlib import Path
R = Path(__file__).resolve().parent.parent; B = R.parent; A = R / "assets" / "a"
P1, P3 = B / "새그림_1차", B / "새그림_3차"
def f(d, n): return Image.open(next(d.glob(n + "_*"))).convert("RGB")
def put(im, name, size, q=80): im = im.resize(size, Image.LANCZOS); im.save(A / (name + ".webp"), quality=q, method=6); print(name, size, (A / (name + ".webp")).stat().st_size // 1000, "KB")
for i in range(1, 6): put(f(P1, f"0{i}").crop((60, 0, 2480, 1361)), f"bg_s{i}", (1280, 720), 78)          # 서리 장소
for n, name in (("21", "sc_kar"), ("22", "sc_har"), ("23", "sc_sha"), ("24", "sc_sol")): put(f(P1, n).crop((0, 0, 1220, 686)), name, (1100, 618), 78)
put(f(P3, "01").crop((300, 30, 2150, 1450)), "hr_k", (1172, 900)); put(f(P3, "02").crop((420, 0, 2320, 1458)), "hr_m", (1172, 900)); put(f(P3, "03").crop((400, 30, 2250, 1450)), "hr_r", (1172, 900))
for n, name in (("08", "mt_re"), ("09", "mt_ep"), ("10", "mt_ab"), ("11", "mt_bag")):
    im = f(P3, n); c = im.crop((844, 60, 1844, 1460)) if n != "11" else im.crop((844, 100, 2044, 1430)); w, h = c.size; s = max(w, h); o = Image.new("RGB", (s, s), (0, 0, 0)); o.paste(c, ((s - w) // 2, (s - h) // 2)); put(o, name, (160, 160), 82)
# 앱 아이콘: 전사 얼굴
im = f(P3, "01").crop((1150, 60, 1950, 860))
for s in (192, 512): im.resize((s, s), Image.LANCZOS).save(R / "static" / f"icon-{s}.png", optimize=True)
im.resize((512, 512)).save(B / "icon_check.png")
