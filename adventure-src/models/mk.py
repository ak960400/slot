from glb import *
W0=weights(); rng=np.random.default_rng(7)
IDX={}
for i,g in enumerate(G0): IDX.setdefault(g,[]).append(i)
def noise(p,s=1,o=0):
    """부드러운 3D 값 잡음 0~1"""
    q=p*s+o*17.3+100; i=np.floor(q).astype(int); f=q-i; f=f*f*(3-2*f); r=0
    def h(a): n=a[:,0]*374761393+a[:,1]*668265263+a[:,2]*2147483647%1000003; n=(n^(n>>13))*1274126177; return ((n^(n>>16))&0xffff)/65535
    for a in(0,1):
        for b in(0,1):
            for c in(0,1): r=r+h(i+[a,b,c])*np.where(a,f[:,0],1-f[:,0])*np.where(b,f[:,1],1-f[:,1])*np.where(c,f[:,2],1-f[:,2])
    return r
def fbm(p,s=1,o=0): return (noise(p,s,o)*.5+noise(p,s*2.1,o+1)*.3+noise(p,s*4.3,o+2)*.2)
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
C=lambda h:(np.array([(h>>16)&255,(h>>8)&255,h&255])/255)**2.2
mix=lambda a,b,t:a+(b-a)*np.asarray(t)[...,None]
class M:      # 그물: p,t,w,c
    def __init__(s,p,t,w,c=None): s.p=np.array(p,float); s.t=np.array(t,int).reshape(-1,3); s.w=np.array(w,float); s.c=np.ones((len(s.p),3)) if c is None else np.array(c,float)
    def col(s,c): s.c=np.broadcast_to(np.array(c,float),s.p.shape).copy(); return s
    def copy(s): return M(s.p,s.t,s.w,s.c)
    @property
    def n(s): return normals(s.p,s.t)
    def ao(s,a=.45,n=2):      # 오목한 곳 어둡게
        L=lap(s.p,s.t,1); d=((L-s.p)*s.n).sum(1); e=np.abs(d).mean()*2.5+1e-9; k=1-a*np.clip(d/e,-.35,1); s.c=s.c*k[:,None]; return s
def join(L):
    L=[x for x in L if x is not None and len(x.p)]; o=0;P=[];T=[];Wt=[];Cc=[]
    for m in L: P.append(m.p);T.append(m.t+o);Wt.append(m.w);Cc.append(m.c);o+=len(m.p)
    return M(np.concatenate(P),np.concatenate(T),np.concatenate(Wt),np.concatenate(Cc))
def lap(p,t,k,pin=None,f=1.):
    E=np.unique(np.sort(np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]),1),axis=0); d=np.zeros(len(p)); np.add.at(d,E[:,0],1); np.add.at(d,E[:,1],1)
    for _ in range(k):
        s=np.zeros_like(p); np.add.at(s,E[:,0],p[E[:,1]]); np.add.at(s,E[:,1],p[E[:,0]]); q=s/np.maximum(d,1)[:,None]; q=p+(q-p)*f
        p=np.where(pin[:,None],p,q) if pin is not None else q
    return p
def bw(b,n): w=np.zeros((n,len(BONES)))
def rigid(P,T,b,c=(1,1,1)):
    w=np.zeros((len(P),len(BONES)))
    for k,x in (b.items() if isinstance(b,dict) else [(b,1)]): w[:,BI[k]]=x
    return M(P,T,w,np.broadcast_to(np.array(c,float),(len(P),3)))
def grid(P,closed=0):      # P[a,b,3] -> 그물
    a,b=P.shape[:2]; t=[]
    for i in range(a-1):
        for j in range(b if closed else b-1):
            q=i*b+j;r=i*b+(j+1)%b; t+=[[q,r,q+b],[r,r+b,q+b]]
    return P.reshape(-1,3),np.array(t)
def lathe(prof,n=14,cap=1):
    P=np.array([[[r*np.cos(x),y,r*np.sin(x)] for x in -np.arange(n)/n*2*np.pi] for r,y in prof]); return grid(P,1)
def tube(pts,rad,n=6,flat=1.,up=None):
    pts=np.array(pts,float); k=len(pts); rad=np.broadcast_to(rad,(k,)); d=np.gradient(pts,axis=0); d/=np.maximum(np.linalg.norm(d,axis=1,keepdims=True),1e-9); R=[]
    for i in range(k):
        u=np.array(up[i] if up is not None else ([0,0,1] if abs(d[i][2])<.9 else [0,1,0]),float); a=np.cross(d[i],u); a/=np.linalg.norm(a)+1e-9; b=np.cross(a,d[i]); R.append([pts[i]+a*np.cos(x)*rad[i]+b*np.sin(x)*rad[i]*flat for x in np.arange(n)/n*2*np.pi])
    return grid(np.array(R),1)
def spike(a,b,r,n=5,bend=None,k=5):
    a=np.array(a,float);b=np.array(b,float); t=np.linspace(0,1,k)[:,None]; pts=a+(b-a)*t
    if bend is not None: pts+=np.array(bend)*(t*(1-t)*4*.5+t*t*.0)
    return tube(pts,r*(1-t[:,0]**1.4)+.001,n)
def box(sz,c=(0,0,0),bev=.15):
    s=np.array(sz)/2; P=[];
    import itertools
    m=min(s)*bev; V=[]
    for sx,sy,sz_ in itertools.product((-1,1),repeat=3):
        for a in range(3): q=np.array([sx,sy,sz_])*(s-m); q[a]+=np.array([sx,sy,sz_])[a]*m; V.append(q)
    from scipy.spatial import ConvexHull
    V=np.array(V); h=ConvexHull(V); T=h.simplices.copy(); 
    for i,f in enumerate(T):
        if np.cross(V[f[1]]-V[f[0]],V[f[2]]-V[f[0]])@h.equations[i,:3]<0: T[i]=f[::-1]
    P=V[T].reshape(-1,3); return P+np.array(c),np.arange(len(P)).reshape(-1,3)
def hull(V,flat=1):
    from scipy.spatial import ConvexHull
    V=np.array(V,float); h=ConvexHull(V); T=h.simplices.copy()
    for i,f in enumerate(T):
        if np.cross(V[f[1]]-V[f[0]],V[f[2]]-V[f[0]])@h.equations[i,:3]<0: T[i]=f[::-1]
    P=V[T].reshape(-1,3); return P,np.arange(len(P)).reshape(-1,3)
MH=B
class Body:
    def __init__(s,ts,H=2.,**k):
        v=shape(ts); s.k=k; p,J,_=pose(v,**{a:b for a,b in k.items() if a in('curl','spread')}); u=np.unique(np.concatenate([F0[i] for i in IDX['body']])); y0=p[u,1].min(); s.s=H/(p[u,1].max()-y0); f=lambda x:(x-[0,y0,0])*s.s
        s.v=f(p); s.P={a:(f(q) if a!='root' else q) for a,q in rig(J).items()}; s.J={a:f(q) for a,q in J.items()}
    def part(s,g,fn=None):
        F=[F0[i] for i in IDX[g]]
        T=tri(F)
        if fn is not None: c=s.v[T].mean(1); w=W0[T].mean(1); T=T[fn(c,w)]
        u,i=np.unique(T,return_inverse=True); m=M(s.v[u],i.reshape(-1,3),W0[u]); m.vi=u; return m
def border(t):
    e=np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]); S={(a,b) for a,b in e.tolist()}; return [(a,b) for a,b in S if (b,a) not in S]
def loops(t):
    N=dict(border(t)); L=[]
    while N:
        a=next(iter(N)); l=[a]; b=N.pop(a)
        while b!=a and b in N: l.append(b); b=N.pop(b)
        if len(l)>5: L.append(l)
    return L
def shell(m,off,sm=3,thick=.012,trim=0,tc=None,bsm=24):
    """몸에 맞는 껍데기. 가장자리를 다듬고 두께를 주고, trim 이면 테두리 관을 두른다"""
    p=m.p.copy(); n0=normals(p,m.t); L=loops(m.t)
    for l in L:
        q=p[l]
        for _ in range(bsm): q=q*.5+(np.roll(q,1,0)+np.roll(q,-1,0))*.25
        p[l]=q
    pin=np.zeros(len(p),bool); 
    for l in L: pin[l]=1
    p=lap(p,m.t,sm,pin,.6); n=normals(p,m.t); n=lap(n,m.t,3); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
    o=off(m.p,n) if callable(off) else off; p=p+n*np.broadcast_to(o,(len(p),))[:,None]; r=M(p,m.t,m.w,m.c); R=[]; Tm=[]
    for l in L:
        q=p[l]; i=q-n[l]*thick; P=np.stack([q,i]); a,t=grid(P,1); w=np.concatenate([m.w[l]]*2); R.append(M(a,t[:,::-1],w)); 
        if trim: a,t=tube(np.r_[q,q[:1]]+np.r_[n[l],n[l][:1]]*trim*.35,trim,5); Tm.append(M(a,t,np.repeat(np.r_[m.w[l],m.w[l][:1]],5,0)))
    return join([r]+R),(join(Tm) if Tm else None)
def cut(m,f):
    """f>0 인 쪽만 남기고 경계를 깨끗이 자른다"""
    v=np.array(f(m.p),float); v[np.abs(v)<1e-6]=1e-6; P=list(m.p);Wt=list(m.w);Cc=list(m.c); E={}; T=[]
    def mid(a,b):
        k=(min(a,b),max(a,b))
        if k not in E: t=v[a]/(v[a]-v[b]); E[k]=len(P); P.append(m.p[a]+(m.p[b]-m.p[a])*t); Wt.append(m.w[a]+(m.w[b]-m.w[a])*t); Cc.append(m.c[a]+(m.c[b]-m.c[a])*t)
        return E[k]
    for tr in m.t:
        k=v[tr]>0; n=k.sum()
        if n==3: T.append(tr); continue
        if n==0: continue
        i=int(np.argmax(k)) if n==1 else int(np.argmin(k)); a,b,c=tr[i],tr[(i+1)%3],tr[(i+2)%3]; x,y=mid(a,b),mid(a,c)
        if n==1: T.append([a,x,y])
        else: T+= [[x,b,c],[x,c,y]]
    T=np.array(T,int); u,i=np.unique(T,return_inverse=True); return M(np.array(P)[u],i.reshape(-1,3),np.array(Wt)[u],np.array(Cc)[u])
def limb(B,a,b,lo,hi):      # 팔다리 구간 0~1
    A,D=B.P[a],B.P[b]-B.P[a]; L=D@D
    return lambda p:np.minimum((p-A)@D/L-lo,hi-(p-A)@D/L)
def mn(*f): return lambda p:np.min([g(p) for g in f],0)
def decim(m,n):
    import bpy
    if len(m.t)<=n: return m
    me=bpy.data.meshes.new('a'); me.from_pydata(m.p.tolist(),[],m.t.tolist()); ob=bpy.data.objects.new('a',me); bpy.context.scene.collection.objects.link(ob)
    md=ob.modifiers.new('d','DECIMATE'); md.ratio=n/len(m.t); e=ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); e.calc_loop_triangles()
    p=np.array([v.co for v in e.vertices]); t=np.array([x.vertices for x in e.loop_triangles]); ob.to_mesh_clear(); bpy.data.objects.remove(ob)
    from scipy.spatial import cKDTree
    d,i=cKDTree(m.p).query(p,k=3); g=1/(d+1e-5); g/=g.sum(1,keepdims=True); return M(p,t,(m.w[i]*g[...,None]).sum(1),(m.c[i]*g[...,None]).sum(1))
def flat(m):
    return M(m.p[m.t].reshape(-1,3),np.arange(len(m.t)*3).reshape(-1,3),m.w[m.t].reshape(-1,len(BONES)),m.c[m.t].reshape(-1,3))
def weld(m):
    q=np.round(m.p,5); u,i=np.unique(q,axis=0,return_inverse=True); i=i.reshape(-1); n=normals(m.p,m.t); a=np.cross(m.p[m.t[:,1]]-m.p[m.t[:,0]],m.p[m.t[:,2]]-m.p[m.t[:,0]]); g=np.zeros((len(u),3))
    for k in range(3): np.add.at(g,i[m.t[:,k]],a)
    g/=np.linalg.norm(g,axis=1,keepdims=True)+1e-12; g=g[i]; return np.where(((g*n).sum(1)>.6)[:,None],g,n)
def save(path,B,parts,mats):
    """parts: [(이름, M, 재질번호)]"""
    out=[]
    for nm,m,k in parts:
        if m is None or not len(m.t): continue
        w=m.w/np.maximum(m.w.sum(1,keepdims=True),1e-9); out.append(dict(name=nm,p=m.p,n=weld(m),w=w,t=m.t,c=np.clip(m.c,0,1),mat=k))
    write(path,B.P,out,mats,[]); 
    import os; print(path,sum(len(o['t']) for o in out),'삼각형',os.path.getsize(path)//1024,'KB',[(o['name'],len(o['t'])) for o in out])
# --- 얼굴 ---
VT=np.zeros(len(V0),int)
for i in IDX['body']:
    for a,b in zip(F0[i],FT0[i]): VT[a]=b
def lipmask(vi):
    from PIL import Image
    a=np.array(Image.open(MH+'mpfb2/src/mpfb/data/textures/mpfb_lips.jpg').convert('L'))/255.; uv=UV0[VT[vi]]; h,w=a.shape; return a[np.clip(((1-uv[:,1])*h).astype(int),0,h-1),np.clip((uv[:,0]*w).astype(int),0,w-1)]
def face(B,skin,lip,brow,eyec,fem=0,stub=0,lid=.35,paint=None):
    m=B.part('body',lambda c,w:(w[:,BI['head']]>.02)|((c[:,1]>B.P['head'][1]-.13)&(np.abs(c[:,0])<.12*B.s/.12))); p=m.p; n=m.n; V=B.v; J=B.J; s=B.s/.12
    LP=lipmask(m.vi)
    c=np.broadcast_to(C(skin),p.shape).copy(); y=p[:,1]; x=np.abs(p[:,0]); z=p[:,2]
    eL=B.J['eye.L']; ey=eL[1]; ex=abs(eL[0]); u=s
    c*=(.93+.14*fbm(p,30))[:,None]
    red=np.exp(-(((x-ex*1.25)/(.024*u))**2+((y-ey+.036*u)/(.02*u))**2))*(z>eL[2]-.03*u); c=mix(c,c*[1.05,.72,.68],red*(.55 if fem else .3))
    nose=np.exp(-((x/(.012*u))**2+((y-ey+.045*u)/(.016*u))**2))*(z>eL[2]); c=mix(c,c*[1.03,.8,.76],nose*.4)
    # 눈두덩, 아이라인
    d=np.sqrt(((x-ex)/(.0235*u))**2+((y-ey)/(.0125*u))**2); sh=np.exp(-((d-1.0)/.45)**2)*(z>eL[2]-.012*u); c=mix(c,c*[.42,.33,.33],sh*(.75 if fem else .55))
    c=mix(c,C(0x140c0c),np.exp(-((d-.86)/.17)**2)*(z>eL[2])*((y>ey-.004*u)*.9+.25))
    # 눈썹: 안쪽에서 바깥으로 살짝 올라간다
    t=(x-ex*.42)/(ex*1.28); by=ey+(.0225+(.0075 if fem else .004)*np.sin(np.clip(t,0,1)*2.2))*u; th=(.0042 if fem else .0062)*u*(1.15-.7*np.clip(t,0,1)); c=mix(c,C(brow),np.exp(-((y-by)/th)**2)*(ss(-.04,.08,t)*(1-ss(.92,1.05,t)))*(z>eL[2]-.02*u)*.93)
    if stub: 
        jaw=ss(.045*u,.062*u,ey-y)*(1-ss(.142*u,.17*u,ey-y))*ss(-.02*u,.03*u,z-B.P['head'][2]); mo=1-np.exp(-((x/(.02*u))**2+((y-ey+.068*u)/(.006*u))**2)); c=mix(c,c*[.42,.38,.38],np.clip(jaw*mo,0,1)*stub*(.6+.6*noise(p,150)))
    c=mix(c,C(lip),LP*(.85 if fem else .6))
    if paint: c=paint(p,c)
    m.c=c; m.ao(.3); E=[]
    for S in('.L','.R'):
        o=B.J['eye'+S]; q=V[np.unique(np.concatenate([F0[i] for i in IDX['helper-'+('l' if S=='.L' else 'r')+'-eye']]))]; o=(q.max(0)+q.min(0))/2; r=(q.max(0)-q.min(0))[1]/2*.985
        P=[]; 
        for a in np.r_[0,.2,.36,.42,.62,.68,.85,1.1,1.5]: P.append([[np.sin(a)*np.cos(b),np.sin(a)*np.sin(b),np.cos(a)] for b in np.arange(18)/18*2*np.pi])
        a,t=grid(np.array(P),1); k=np.arccos(np.clip(a[:,2],-1,1)); cc=np.where((k<.23)[:,None],C(0x050303),np.where((k<.6)[:,None],C(eyec)*(1+.5*np.where(k>.4,1,-.3))[:,None],np.where((k<.66)[:,None],C(0x1a1010),C(0xd8cfc8)))); a[:,0]+=0; E.append(rigid(o+a*r*[1,1,1],t[:,::-1] if np.cross(a[t[-1][1]]-a[t[-1][0]],a[t[-1][2]]-a[t[-1][0]])@a[t[-1][0]]<0 else t,'head')); E[-1].c=cc
    return m,join(E)
# --- 머리카락: 두피에서 자라나는 납작한 다발 ---
def hair(B,strands,col,col2,tip=None):
    L=[]
    for pts,r,fl,up in strands:
        n_=len(pts); k_=[*range(0,n_-1,2),n_-1]; pts=pts[k_]; up=[up[i] for i in k_] if up is not None else None
        a,t=tube(pts,r*np.sin(np.linspace(.35,1,len(pts))*np.pi)**.7+.0008,5,fl,up); w=np.zeros((len(a),len(BONES))); y=a[:,1]; h=B.P['head'][1]; k=ss(h-.12,h+.03,y); w[:,BI['head']]=k; w[:,BI['chest']]=1-k; f=np.repeat(np.linspace(0,1,len(pts)),5); j=rng.uniform(.75,1.25); c=mix(np.broadcast_to(C(col),(len(a),3)),np.broadcast_to(C(col2),(len(a),3)),ss(.2,1,f))*j; c*=np.tile([1.1,1,.8,.7,1],len(pts))[:,None]; L.append(M(a,t,w,c))
    return join(L)
