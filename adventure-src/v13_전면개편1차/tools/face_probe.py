# 얼굴 맞추기용: 그림 얼굴을 눈금과 함께 크게, 3D 얼굴 정면을 눈금과 함께
from mesh3d import *
from PIL import Image, ImageDraw
B = ROOT.parent / '이미지 영상/게임 그림 2026-12-24/어드벤쳐월드 캐릭터'
def raster(h, S=700):
    """앞에서 본 얼굴 (자를 대려고). 1픽셀 = .32m/S"""
    g = Glb(ROOT / f'assets/m/{h}.glb'); im = np.zeros((S, S, 3)); zb = np.full((S, S), -9.); ey = g.mesh('eye'); cy = ey['p'][:, 1].mean() - .02
    for n, c in (('skin', (.8, .65, .55)), ('eye', (.3, .5, 1.))):
        m = g.mesh(n); p = m['p']; X = (p[:, 0] / .32 + .5) * S; Y = (.5 - (p[:, 1] - cy) / .32) * S
        for t in m['t']:
            a, b, d = t; q = p[t]
            if q[:, 1].max() < cy - .2 or abs(q[:, 0]).min() > .2: continue
            N = np.cross(q[1] - q[0], q[2] - q[0]); l = np.linalg.norm(N)
            if l == 0 or N[2] <= 0: continue
            N = N / l; s = max(.1, N @ np.array([.45, .45, .77])); x, y = X[t], Y[t]; x0, x1 = int(max(0, np.floor(x.min()))), int(min(S - 1, np.ceil(x.max()))); y0, y1 = int(max(0, np.floor(y.min()))), int(min(S - 1, np.ceil(y.max())))
            if x1 < x0 or y1 < y0: continue
            gx, gy = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); D = (y[1] - y[2]) * (x[0] - x[2]) + (x[2] - x[1]) * (y[0] - y[2])
            if abs(D) < 1e-9: continue
            u = ((y[1] - y[2]) * (gx - x[2]) + (x[2] - x[1]) * (gy - y[2])) / D; v = ((y[2] - y[0]) * (gx - x[2]) + (x[0] - x[2]) * (gy - y[2])) / D; w = 1 - u - v; k = (u >= -.01) & (v >= -.01) & (w >= -.01); z = u * q[0, 2] + v * q[1, 2] + w * q[2, 2]; zz = zb[y0:y1 + 1, x0:x1 + 1]; k &= z > zz; zz[k] = z[k]; im[y0:y1 + 1, x0:x1 + 1][k] = np.array(c) * s
    return Image.fromarray((np.clip(im, 0, 1) * 255).astype('u1')), cy
def gridon(i, step, x0, y0, sc):
    d = ImageDraw.Draw(i)
    for v in range(0, i.width, 1):
        a = x0 + v / sc
        if int(a / step) != int((a - 1 / sc) / step): d.line([(v, 0), (v, i.height)], fill=(255, 255, 0)); d.text((v + 1, 0), str(int(a)), fill=(255, 255, 255))
    for v in range(0, i.height, 1):
        a = y0 + v / sc
        if int(a / step) != int((a - 1 / sc) / step): d.line([(0, v), (i.width, v)], fill=(255, 255, 0)); d.text((0, v + 1), str(int(a)), fill=(255, 255, 255))
    return i
if __name__ == '__main__':
    o = Image.new('RGB', (2100, 1400)); 
    for k, (h, f, box) in enumerate((('hk', '전사_남', None), ('hr', '궁수_남', None), ('hm', '마법사_여', None))):
        i = Image.open(B / (f + '.jpg')).convert('RGB'); print(f, i.size); W, H = i.size; r = {'hk': (.44, .06, .58, .2), 'hr': (.44, .055, .58, .195), 'hm': (.43, .11, .57, .25)}[h]; c = ((r[0] * W), (r[1] * H)); s = max((r[2] - r[0]) * W, (r[3] - r[1]) * H); cr = i.crop((int(c[0]), int(c[1]), int(c[0] + s), int(c[1] + s))).resize((700, 700), Image.LANCZOS); o.paste(gridon(cr, 10, int(c[0]), int(c[1]), 700 / s), (k * 700, 0))
        m, cy = raster(h); d = ImageDraw.Draw(m); print(h, 'cy', round(cy, 4))
        for t in range(-160, 161, 10): v = (t / 320 + .5) * 700; d.line([(v, 0), (v, 700)], fill=(90, 90, 0)); d.line([(0, v), (700, v)], fill=(90, 90, 0)); d.text((v, 0), str(t), fill=(255, 255, 255)); d.text((0, v), str(-t), fill=(255, 255, 255))
        o.paste(m, (k * 700, 700))
    o.save(ROOT / 'dist/shots/face_probe.png')
