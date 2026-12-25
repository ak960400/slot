# 제미나이 바닥 그림 -> 게임 바닥: 별 표시가 없는 부분만 잘라 가장자리를 다시 잇고, 보스방 원판을 만든다
import numpy as np, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
SRC=Path(sys.argv[1]); OUT=Path(__file__).resolve().parent.parent/'assets/t'; OUT.mkdir(exist_ok=True)
N={'c_thin':18,'c_crack':43,'c_deep':24,'c_blood':13,'f_cool':23,'f_ash':15,'f_crack':45,'f_lava':'08','l_wet':31,'l_moss':'00','l_marble':10,'l_rune':42,'p_mud':'mud','p_wood':46,'p_bone':'02','p_pool':'01'}
S=2048
def load(i):
    p=next(q for q in SRC.iterdir() if q.stem==str(i)); return np.asarray(Image.open(p).convert('RGB').resize((S,S),Image.LANCZOS)).astype(np.float32)
def blendx(a,w,ov):   # 폭 w 로 자르고 [w,w+ov] 를 왼쪽 끝에 섞는다
    b=a[:,:w].copy(); t=np.linspace(0,1,ov)[None,:,None]; t=t*t*(3-2*t); b[:,:ov]=a[:,w:w+ov]*(1-t)+a[:,:ov]*t; return b
def best(a,lo,hi,ov):  # 이어지는 자리의 차이가 가장 작은 폭
    g=a.mean(2)[::4]; c=[(np.abs(g[:,:ov]-g[:,w:w+ov]).mean(),w) for w in range(lo,hi,2)]; return min(c)
def cut(a,ov=90):
    # 별은 오른쪽 아래(1860~2000). 그림이 원래 이어지므로 굴려도 되지만 자르는 쪽이 항상 별을 피하도록 왼쪽 위에서 자른다
    ey,h=best(a.transpose(1,0,2),1150,1840-ov,ov); a2=blendx(a.transpose(1,0,2),h,ov).transpose(1,0,2)
    ex,w=best(a2,1150,1840-ov,ov); r=blendx(a2,w,ov); return r,(w,h,round(float(ex),1),round(float(ey),1))
T={}
for n,i in N.items():
    r,info=cut(load(i)); T[n]=r; im=Image.fromarray(r.clip(0,255).astype(np.uint8)).resize((1024,1024),Image.LANCZOS); im.save(OUT/f'{n}.webp',quality=80,method=6); print(n,info,(OUT/f'{n}.webp').stat().st_size//1000,'KB')
# --- 보스방 원판: 바닥 두 장 + 동심원 고리 + 새긴 문양 ---
def disc(name,base,ring,glow,sides,scale=1.0):
    D=1536; y,x=np.mgrid[0:D,0:D]; u=(x+.5)/D*2-1; v=(y+.5)/D*2-1; r=np.hypot(u,v); a=np.arctan2(v,u)
    def tex(t,k,ox=0,oy=0): h,w=t.shape[:2]; return t[((v*k+oy)*h/2).astype(int)%h,((u*k+ox)*w/2).astype(int)%w]
    c=tex(T[base],scale*1.6)*.9; q=tex(T[ring],scale*2.2,.3,.7)*.62; m=((r>.60)&(r<.80))[...,None]; c=np.where(m,q,c); c=np.where((r>.93)[...,None],q*.8,c)
    L=Image.new('L',(D*2,D*2)); d=ImageDraw.Draw(L); C=D; R=D
    ln=lambda p,w=9: d.line([(C+R*px,C+R*py) for px,py in p],fill=255,width=w,joint='curve')
    circ=lambda k,w=10: d.ellipse([C-R*k,C-R*k,C+R*k,C+R*k],outline=255,width=w)
    for k,w in((.60,14),(.625,5),(.80,14),(.775,5),(.93,12),(.30,8),(.12,10)): circ(k,w)
    P=lambda k,t:(k*np.cos(t),k*np.sin(t))
    for s in range(sides):
        t=s/sides*2*np.pi-np.pi/2; ln([P(.60,t),P(.60,t+2*np.pi*((sides-1)//2)/sides)],10); ln([P(.12,t),P(.30,t)],8); ln([P(.80,t),P(.93,t)],9)
        g=t+np.pi/sides; ln([P(.42,g),P(.36,g-.09),P(.30,g),P(.36,g+.09),P(.42,g)],7)
    rng=np.random.default_rng(len(name)*7+sides)
    for s in range(sides*5):   # 고리의 룬 글자 (뜻 없는 무늬)
        t=(s+.5)/(sides*5)*2*np.pi
        for _ in range(3): k1,k2=rng.uniform(.655,.745,2); o1,o2=rng.uniform(-.026,.026,2); ln([P(k1,t+o1),P(k2,t+o2)],7)
        ln([P(.655,t),P(.745,t)],8)
    L=L.resize((D,D),Image.LANCZOS); l=np.asarray(L).astype(np.float32)[...,None]/255; b=np.asarray(L.filter(ImageFilter.GaussianBlur(9))).astype(np.float32)[...,None]/255
    c=c*(1-.55*b)+np.array(glow,np.float32)*(l*.55+b*.3); c*=(1-.35*np.clip((r-.8)/.2,0,1))[...,None]
    Image.fromarray(c.clip(0,255).astype(np.uint8)).resize((1024,1024),Image.LANCZOS).save(OUT/f'{name}.webp',quality=84,method=6); print(name,(OUT/f'{name}.webp').stat().st_size//1000,'KB')
disc('f_boss','f_crack','f_cool',(255,92,18),7); disc('l_boss','l_wet','l_moss',(150,95,255),8); disc('p_boss','p_mud','p_bone',(120,215,40),5)
