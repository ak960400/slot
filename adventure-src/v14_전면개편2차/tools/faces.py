# 제미나이 얼굴 그림을 3D 얼굴 정면 좌표에 맞춰 굽는다 -> assets/t/face_{k,m,r}.webp (512, 모델 .34m 폭)
# 맞춤점: 눈 두 개, 코 밑, 입, 턱. 얼굴을 바꾸려면 원본과 아래 숫자만 고치면 된다
import sys,numpy as np; from PIL import Image; sys.path.insert(0,'tools')
from facefit import load
P=sys.argv[1]+'/'; A=P+'어드벤쳐월드 바닥/'; q=1024/600
SRC={'k':(A+'얼굴_전사.jpg',[236*q,366*q],[273*q,372*q,420*q,512*q],[235,367],[257,350,402,478],(124,168)),
 'r':(A+'얼굴_다음.jpg',[236*q,363*q],[263*q,356*q,407*q,497*q],[237,365],[255,350,402,480],(122,168)),
 'm':(P+'어드벤쳐월드 캐릭터/마법사_여.jpg',[414.6,451],[197.6,224.5,235,256.6],[239,363],[253,340,386,474],(112,150))}
S=512
for h,(f,ex,ys,mx,my,(rx,ry)) in SRC.items():
    im=np.asarray(Image.open(f).convert('RGB')).astype(float); sc=(ex[1]-ex[0])/(mx[1]-mx[0]); g=np.arange(S)*600/S
    X=ex[0]+(g-mx[0])*sc; ky=[my[0]-300]+my+[my[-1]+120]; kv=[ys[0]-300*sc]+ys+[ys[-1]+120*sc]; Y=np.interp(g,ky,kv)
    XX,YY=np.meshgrid(np.clip(X,0,im.shape[1]-1.01),np.clip(Y,0,im.shape[0]-1.01)); x0,y0=XX.astype(int),YY.astype(int); a,b=(XX-x0)[...,None],(YY-y0)[...,None]
    o=im[y0,x0]*(1-a)*(1-b)+im[y0,x0+1]*a*(1-b)+im[y0+1,x0]*(1-a)*b+im[y0+1,x0+1]*a*b
    gx,gy=np.meshgrid(g,g); cy=(my[0]-20+my[-1])/2-14; d=np.sqrt(((gx-301)/rx)**2+((gy-cy)/ry)**2); m=np.clip((1.02-d)/.2,0,1); m=m*m*(3-2*m)
    print(h,'얼굴 평균색',o[m>.9].mean(0).round())
    Image.fromarray(np.dstack([o,m*255]).clip(0,255).astype('u1')).save(f'assets/t/face_{h}.webp',quality=86,method=6,exact=True)
    M=load(h); print('  눈 높이',M['eye'][0][:,1].mean())
