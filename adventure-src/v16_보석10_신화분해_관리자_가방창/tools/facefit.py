# 3D 얼굴 정면(기본 자세)과 얼굴 그림을 눈금으로 나란히. 한 칸 60, 그림 600 = 모델 .34m
import json,struct,sys,numpy as np
from PIL import Image,ImageDraw
D='/tmp/claude-0/s/202194729236/scratchpad/'; ty={5126:('f4',4),5123:('u2',2),5125:('u4',4),5121:('u1',1),5122:('i2',2),5120:('i1',1)};nc={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def load(h):
    b=open(f'assets/m/h{h}.glb','rb').read();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);bs=20+n+8
    def acc(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];t,s=ty[a['componentType']];c=nc[a['type']];o=bs+v.get('byteOffset',0)+a.get('byteOffset',0);st=v.get('byteStride') or s*c
        r=np.array([np.frombuffer(b,t,c,o+k*st) for k in range(a['count'])]).astype(float)
        return r/np.iinfo(t).max if a.get('normalized') else r
    return {m['name']:(acc(m['primitives'][0]['attributes']['POSITION']),acc(m['primitives'][0]['indices']).reshape(-1,3).astype(int)) for m in j['meshes'] if m['name'] in('skin','eye')}
def draw(M,cy,S=600):
    im=np.zeros((S,S,3));zb=np.full((S,S),-9.)
    for nm,col in(('skin',(.8,.65,.55)),('eye',(.2,.4,1))):
        p,idx=M[nm];X=(p[:,0]/.34+.5)*S;Y=(.42-(p[:,1]-cy)/.34)*S
        for t in idx:
            w=p[t]
            if abs(w[:,1]-cy).min()>.2 or abs(w[:,0]).min()>.17:continue
            N=np.cross(w[1]-w[0],w[2]-w[0]);l=np.linalg.norm(N)
            if l==0 or N[2]<=0:continue
            s=max(.1,N/l@np.array([.45,.45,.77]));x,y=X[t],Y[t];x0,x1=max(0,int(x.min())),min(S-1,int(x.max())+1);y0,y1=max(0,int(y.min())),min(S-1,int(y.max())+1)
            if x1<x0 or y1<y0:continue
            gx,gy=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1));d=(y[1]-y[2])*(x[0]-x[2])+(x[2]-x[1])*(y[0]-y[2])
            if abs(d)<1e-9:continue
            u=((y[1]-y[2])*(gx-x[2])+(x[2]-x[1])*(gy-y[2]))/d;v=((y[2]-y[0])*(gx-x[2])+(x[0]-x[2])*(gy-y[2]))/d;k=(u>=-.01)&(v>=-.01)&(u+v<=1.01);z=u*w[0,2]+v*w[1,2]+(1-u-v)*w[2,2];zz=zb[y0:y1+1,x0:x1+1];k&=z>zz;zz[k]=z[k];im[y0:y1+1,x0:x1+1][k]=np.array(col)*s
    return Image.fromarray((np.clip(im,0,1)*255).astype('u1'))
def grid(i):
    d=ImageDraw.Draw(i)
    for q in range(0,600,30): d.line((q,0,q,600),fill=(140,140,0) if q%60==0 else (60,60,0));d.line((0,q,600,q),fill=(140,140,0) if q%60==0 else (60,60,0))
    for q in range(0,600,60): d.text((q+2,0),str(q),fill=(255,255,255));d.text((0,q),str(q),fill=(255,255,255))
    return i
if __name__=='__main__':
    P='/mnt/user-data/uploads/클로드/이미지 영상/게임 그림 2026-12-24/';W=Image.new('RGB',(1810,1210))
    a=Image.open(P+'어드벤쳐월드 바닥/얼굴_전사.jpg').convert('RGB');b=Image.open(P+'어드벤쳐월드 바닥/얼굴_다음.jpg').convert('RGB');c=Image.open(P+'어드벤쳐월드 캐릭터/궁수_남.jpg').convert('RGB');print(a.size,b.size,c.size);w,h=c.size;c=c.crop((int(.42*w),int(.045*h),int(.6*w),int(.045*h)+int(.18*w)))
    for k,i in enumerate((a,b,c)): W.paste(grid(i.resize((600,600))),(k*605,0))
    for k,q in enumerate('kmr'):
        M=load(q);cy=M['eye'][0][:,1].mean();print(q,'eye y',cy,'x',M['eye'][0][:,0].min(),M['eye'][0][:,0].max(),'z',M['skin'][0][:,2].max());W.paste(grid(draw(M,cy)),(k*605,605))
    W.save(D+'facefit.png')
