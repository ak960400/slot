from mk import *
import sys
MATS=[{'name':'skin','pbrMetallicRoughness':{'metallicFactor':0,'roughnessFactor':.55}},{'name':'cloth','doubleSided':True,'pbrMetallicRoughness':{'metallicFactor':.05,'roughnessFactor':.85}},{'name':'metal','doubleSided':True,'pbrMetallicRoughness':{'metallicFactor':.75,'roughnessFactor':.36}},{'name':'trim','pbrMetallicRoughness':{'metallicFactor':.85,'roughnessFactor':.28}},{'name':'glow','emissiveFactor':[.5,.5,.5],'pbrMetallicRoughness':{'metallicFactor':0,'roughnessFactor':.3}},{'name':'hair','doubleSided':True,'pbrMetallicRoughness':{'metallicFactor':.1,'roughnessFactor':.42}},{'name':'eye','pbrMetallicRoughness':{'metallicFactor':0,'roughnessFactor':.12}}]
ID=lambda *b:[BI[x] for x in b]
both=lambda n:ID(n+'.l',n+'.r')
def _x():0
def strand(p0,dirs,seg,n=7,grav=.0,wav=0,ph=0):
    pts=[np.array(p0,float)]; 
    for i in range(n-1):
        t=i/(n-2); d=np.array(dirs[0])*(1-t)+np.array(dirs[1])*t; d=d/np.linalg.norm(d); q=pts[-1]+d*seg; q=q+np.array([np.cos(ph+i*1.7),0,np.sin(ph+i*1.7)])*wav; pts.append(q)
    return np.array(pts)
def scalp(B,n,ymin,fn=None):
    """머리 겉면에서 고르게 뽑은 점과 법선"""
    m=B.part('body',lambda c,w:w[:,BI['head']]>.8); nn=m.n; h=B.P['head']; ey=B.J['eye.L'][1]; u=B.s/.12
    ok=(m.p[:,1]>ymin(m.p) if callable(ymin) else m.p[:,1]>ymin)
    if fn is not None: ok&=fn(m.p,nn)
    i=np.where(ok)[0]; pick=[]; d=np.full(len(i),9e9); j=0
    for _ in range(min(n,len(i))): pick.append(i[j]); d=np.minimum(d,((m.p[i]-m.p[i[j]])**2).sum(1)); j=int(d.argmax())
    return m.p[pick],nn[pick]
def hairline(B,fr=.075,side=.0,back=-.075):
    e=B.J['eye.L']; u=B.s/.12
    def f(p):
        z=(p[:,2]-B.P['head'][2])/u; return e[1]+u*np.where(z>.035,fr-.018*np.clip(np.abs(p[:,0])/(.06*u),0,1)**2*2,np.where(z>-.012,side+.03,back))
    return f
def flow(B,p,n,d,seg,k,lift,fall=0.,jit=.0,free=.45,wav=0.):
    """머리 겉면을 따라 흐르다가 끝에서 떨어지는 머리카락 한 다발"""
    from scipy.spatial import cKDTree
    if not hasattr(B,'_hd'): m=B.part('body',lambda c,w:c[:,1]>B.P['head'][1]-.07); L=loops(m.t); pin=np.zeros(len(m.p),bool); pin[L[0]]=1; q0=lap(m.p,m.t,60,pin,.5); m.p=np.where((np.abs(m.p[:,0])>.055*B.s/.12)[:,None],q0,m.p); B._hd=(cKDTree(m.p),m.p,m.n)
    T,mp,mn=B._hd; q=p+n*lift*.3; o=[q]; U=[n]; ph=rng.uniform(0,6)
    for i in range(k):
        t=i/k; _,j=T.query(q); nn=mn[j]; v=np.array(d(q,nn) if d.__code__.co_argcount-len(d.__defaults__ or ())>1 else d(q),float)+rng.normal(0,jit,3)*.4; v=v+[0,-fall*t*2,0]; v-=nn*min(0,v@nn)*1. ; v-=nn*(v@nn)*(1-t)*.9; v/=np.linalg.norm(v)+1e-9; q=q+v*seg
        if wav: q=q+np.array([np.sin(ph+i*.9),0,np.cos(ph+i*.9)])*wav*t
        _,j=T.query(q); h=(q-mp[j])@mn[j]; L=lift*(.6+.6*np.sin(min(1,t*1.6)*np.pi*.75)); 
        if h<L: q=q+(mn[j]*(L-h) if q[1]>B.P['head'][1]-.03 else np.array([mn[j][0]*.3,0,mn[j][2]])*(L-h))
        o.append(q); U.append(nn)
    return np.array(o),U
def part_(q,B,sg,wd=.073):
    """얼굴 앞에서는 옆으로 갈라지게"""
    r=(q-B.P['head'])/(B.s/.12); f=ss(.02,.06,r[2:3])[0]*ss(.02,.08,(B.J['eye.L'][1]+.085*B.s/.12-q[1:2])/(B.s/.12)+.06)[0]; return sg*f*2.6*(abs(r[0])<wd or r[0]*sg<0)
def cap(B,off,col,line,sm=2):
    m=B.part('body',lambda c,w:(w[:,BI['head']]>.6)&(c[:,1]>line(c))); s,_=shell(m,off,sm,.004); return s.col(C(col)).ao(.3)
def skirt(B,y0,y1,r0,r1,open_=None,n=30,k=11,fold=.02,zoff=0,wl=1,hang=0):
    """허리에서 내려오는 천: 다리 움직임을 따라간다. open_=(각도, 폭) 트임"""
    P=np.zeros((k,n,3)); W=np.zeros((k,n,len(BONES))); hp=B.P['hips']
    a0,a1=(0,2*np.pi) if open_ is None else (open_[0]+open_[1]/2,open_[0]+2*np.pi-open_[1]/2)
    for i in range(k):
        t=i/(k-1); y=y0+(y1-y0)*t; 
        for j in range(n):
            a=a0+(a1-a0)*j/(n if open_ is None else n-1); f=1+fold*t*np.sin(a*9+1.3)+fold*.6*t*np.sin(a*17); rx=(r0[0]+(r1[0]-r0[0])*t**.8)*f; rz=(r0[1]+(r1[1]-r0[1])*t**.8)*f
            x=np.sin(a)*rx; z=np.cos(a)*rz+zoff; P[i,j]=[x,y-hang*t*np.abs(np.cos(a)),z]; l=ss(.02,.98,t)*wl; s=ss(-.09,.09,x); lo=ss(.62,1.,t)*.55
            W[i,j,BI['hips']]=1-l
            for S,q in(('.l',s),('.r',1-s)): W[i,j,BI['upperleg'+S]]=l*q*(1-lo); W[i,j,BI['lowerleg'+S]]=l*q*lo
    p,t=grid(P,open_ is None); return M(p,t,W.reshape(-1,len(BONES)))
def cloak(B,w0,w1,y0,y1,z0,z1,n=15,k=13,fold=.03):
    P=np.zeros((k,n,3)); W=np.zeros((k,n,len(BONES)))
    for i in range(k):
        t=i/(k-1)
        for j in range(n):
            a=(j/(n-1)-.5)*2; w=w0+(w1-w0)*t**.8; P[i,j]=[a*w,y0+(y1-y0)*t-.05*abs(a)*(1-t),z0+(z1-z0)*t**1.3+(1-t)*.10*a*a+fold*t*np.sin(a*8+.6)]
            h=ss(.35,.8,t); W[i,j,BI['chest']]=1-ss(.1,.55,t); W[i,j,BI['spine']]=ss(.1,.55,t)*(1-h); W[i,j,BI['hips']]=h*(1-.35*ss(.7,1,t)); s=ss(-.5,.5,a); W[i,j,BI['upperleg.l']]=h*.35*ss(.7,1,t)*s; W[i,j,BI['upperleg.r']]=h*.35*ss(.7,1,t)*(1-s)
    p,t=grid(P); return M(p,t,W.reshape(-1,len(BONES)))
def edge(m,r,idx=None):      # 천 가장자리 금테
    o=[]
    for l in loops(m.t):
        q=m.p[l]+[0,0,0]; a,t=tube(np.r_[q,q[:1]],r,4); o.append(M(a,t,np.repeat(np.r_[m.w[l],m.w[l][:1]],4,0)))
    return join(o)
def bands(B,b0,b1,s,lo,hi):      # 팔다리 구간 (0..1)
    a,b=B.P[b0+s],B.P[b1+s]; d=b-a; L=np.linalg.norm(d); d/=L
    def f(c,w): t=((c-a)@d)/L; return (t>lo)&(t<hi)&(w[:,[BI[x+s] for x in ('upperarm','lowerarm','hand','upperleg','lowerleg','foot','toes')]].sum(1)>.55)
    return f
def ring(c,ax,R,r,n=20,sq=(1,1)):
    ax=np.array(ax,float); u=np.cross(ax,[.3,1,.2]); u/=np.linalg.norm(u); v=np.cross(ax,u); return tube([np.array(c)+u*np.cos(a)*R*sq[0]+v*np.sin(a)*R*sq[1] for a in np.linspace(0,2*np.pi,n+1)],r,6)
def pauldron(B,s,scale=1.,lames=3,flare=.0):
    """겹쳐 내려오는 어깨 갑"""
    sg=1 if s=='.l' else -1; o=B.P['upperarm'+s]; out=[];tr=[]; u=B.s/.12
    for k in range(lames):
        R=(.118-.011*k)*scale*u; cx=(.012+.062*k)*u; P=[]
        for i in range(7):
            th=(.12+.88*i/6)*(1.42 if k==0 else 1.2)
            P.append([[cx+np.sin(th)*0+ (np.cos(th)*.35 if k==0 else (i/6)*.075/ .118)*R*(1.0) , 0,0] for _ in range(13)])
        P=[]
        for i in range(6):          # i: 팔 방향, j: 둘레
            t=i/5; prof=np.sin((.25+.75*t)*np.pi/2) if k==0 else 1-.10*(1-t)
            x=cx+(-.055+.115*t if k==0 else -.012+.082*t)*u*scale; r=R*prof*(1+flare*t*t)
            P.append([[x,np.cos(a)*r*.98+.012*u,np.sin(a)*r*1.02] for a in np.linspace(-1.75,1.75,15)])
        P=np.array(P); P[...,0]*=sg; p,t=grid(P); p=p+o; t=t if sg>0 else t[:,::-1]
        w={'upperarm'+s:.55+.2*k,'chest':.45-.2*k} if k<3 else {'upperarm'+s:1}; m=rigid(p,t,w); out.append(m)
        l=[5*15+j for j in range(15)]; a,tt=tube(p[l]*1,.0062*u,5); tr.append(rigid(a,tt,w)); l=[i*15 for i in range(6)]; 
        for q in(l,[x+14 for x in l]): a,tt=tube(p[q],.005*u,5); tr.append(rigid(a,tt,w))
    return join(out),join(tr)

def tights(B,*f):
    m=B.part('helper-tights'); return cut(m,mn(*f))
side=lambda sg:(lambda p:p[:,0]*sg-.001)
below=lambda y:(lambda p:y-p[:,1])
above=lambda y:(lambda p:p[:,1]-y)
def torso(B,arm,neck,low):
    u=B.s/.12; ny=B.P['head'][1]
    return [lambda p:arm*u-np.abs(p[:,0])+.25*np.maximum(0,p[:,1]-B.P['upperarm.l'][1])*0-.35*np.maximum(0,B.P['upperarm.l'][1]-.02*u-p[:,1])*(np.abs(p[:,0])>.1*u)*0, lambda p:ny-neck*u-p[:,1]+.0*p[:,0]+ -.35*np.maximum(0,p[:,2]-B.P['head'][2])*0, above(low)]

def keepface(B,m,n):
    """얼굴 앞쪽은 그대로, 뒤통수와 목만 줄인다"""
    u=B.s/.12; e=B.J['eye.L']; c=m.p[m.t].mean(1); f=(c[:,2]>B.P['head'][2]+.035*u)&(c[:,1]>e[1]-.13*u)&(c[:,1]<e[1]+.085*u); R=[]
    for k in(f,~f): u_,i=np.unique(m.t[k],return_inverse=True); R.append(M(m.p[u_],i.reshape(-1,3),m.w[u_],m.c[u_]))
    return R[0],R[1]

def weapon(B,kind):
    """손에 쥔 무기: y=엄지 쪽(칼날), x=팔 방향. 자루는 원점"""
    R=KN['handslot.r'][0]; O=B.P['handslot.r']; u=B.s/.12; b='handslot.r'
    pl=lambda pts,th:hull([[x,y,th*z*k] for x,y,k in pts for z in(1,-1)])     # 납작한 판, k=두께 비율
    G={0:[],1:[],2:[],3:[]}; add=lambda k,pt,c=(1,1,1),f=1:G[k].append((lambda m:flat(m) if f else m)(rigid((pt[0]*u)@R.T+O,pt[1],b,c)))
    rod=lambda k,a,c,r0,r1,n=8,col=(1,1,1):add(k,tube([np.array(a),np.array(c)],np.array([r0,r1]),n),col,0)
    if kind=='k':
        y0=.17; W=.075; add(0,hull([[W,y0,0],[-W,y0,0],[0,y0,.02],[0,y0,-.02],[W*.86,1.18,0],[-W*.86,1.18,0],[0,1.18,.015],[0,1.18,-.015],[0,1.5,0]]))
        for s in(1,-1): add(0,hull([[s*W*.8,y0,.012],[s*W*.8,y0,-.012],[s*.125,.27,0],[s*W*.8,.36,.01],[s*W*.8,.36,-.01]]))
        rod(0,[0,-.30,0],[0,.14,0],.021,.021,8,C(0x2a1a12))
        for i in range(9): add(0,ring([0,-.27+.042*i,0],[0,1,.25],.0225,.0055,8),C(0x4a2c1c),0)
        for s in(1,-1): add(1,tube([[0,.15,0],[s*.10,.155,0],[s*.19,.19,0],[s*.235,.27,0]],np.array([.032,.026,.019,.003]),6),(1,1,1),0)
        add(1,hull([[0,.09,.0],[.05,.15,0],[-.05,.15,0],[0,.22,0],[0,.15,.04],[0,.15,-.04]])); add(1,lathe([(.001,-.375),(.036,-.345),(.036,-.32),(.02,-.295),(.001,-.295)],10),(1,1,1),0)
        add(2,hull([[.02,.15,.03],[-.02,.15,.03],[0,.185,.03],[0,.115,.03],[0,.15,.052]])); add(2,hull([[.012,.28,.0225],[-.012,.28,.0225],[.012,1.05,.0195],[-.012,1.05,.0195],[0,1.18,.017],[0,.25,.022],[0,.6,.026]])); add(2,hull([[.012,.28,-.0225],[-.012,.28,-.0225],[.012,1.05,-.0195],[-.012,1.05,-.0195],[0,1.18,-.017],[0,.25,-.022],[0,.6,-.026]]))
        for s in(1,-1):
            for i in range(3): add(3,spike([s*W*.9,.42+.24*i,0],[s*(W+.075),.53+.24*i,0],.022,4),(1,1,1),0)
    if kind=='m':
        rod(0,[0,-.72,0],[0,.86,0],.017,.02,8,C(0x5a4a5c)); add(1,lathe([(.001,-.80),(.012,-.76),(.026,-.71),(.018,-.68)],8),(1,1,1),0)
        for y in(-.12,.12,.62): add(1,ring([0,y,0],[0,1,0],.022,.008,10),(1,1,1),0)
        for i in range(3):
            q=i*2.094+.5; e=lambda r,y:[np.sin(q)*r,y,np.cos(q)*r]; add(1,tube([e(.015,.80),e(.085,.88),e(.115,1.0),e(.085,1.12),e(.03,1.22)],np.array([.018,.017,.015,.011,.002]),6),(1,1,1),0)
        add(2,hull([[0,1.12,0],[0,.88,0]]+[[np.sin(a)*.052,1.0,np.cos(a)*.052] for a in np.arange(6)/6*6.283])); 
        for i in range(3): q=i*2.094+1.55; add(3,tube([[np.sin(q)*r,y,np.cos(q)*r] for r,y in((.02,.72),(.10,.76),(.17,.86),(.19,1.0),(.16,1.13))],np.array([.015,.015,.012,.008,.001]),5),(1,1,1),0)
    if kind=='r':
        add(0,box((.62,.05,.05),(.16,.075,0),.2),C(0x6a4a30)); add(0,box((.20,.10,.04),(-.22,.045,0),.25),C(0x6a4a30)); rod(0,[0,-.09,0],[0,.06,0],.018,.022,8,C(0x3a2618)); add(1,box((.34,.014,.056),(.22,.105,0),.2))
        for s in(1,-1): add(0,tube([[.44,.08,0],[.43,.08,s*.12],[.36,.085,s*.25],[.25,.09,s*.35]],np.array([.026,.024,.018,.009]),6),(1,1,1),0); add(1,tube([[.25,.09,s*.35],[.27,.09,s*.37],[.30,.09,s*.36]],np.array([.012,.013,.004]),5),(1,1,1),0); rod(1,[.25,.092,s*.35],[-.02,.112,0],.0025,.0025,4)
        rod(1,[-.02,.118,0],[.50,.118,0],.007,.007,6); add(1,hull([[.50,.118,.018],[.50,.118,-.018],[.59,.118,0],[.51,.13,0],[.51,.106,0]])); add(1,tube([[.46,.03,0],[.52,.02,0],[.54,.07,0],[.47,.09,0]],.008,5),(1,1,1),0)
        add(2,hull([[.40,.125,0],[.40,.095,0],[.44,.11,.022],[.44,.11,-.022],[.36,.11,.022],[.36,.11,-.022]]))
        for s in(1,-1):
            for i in range(2): add(3,spike([.42-.05*i,.09,s*(.12+.11*i)],[.52-.03*i,.13,s*(.18+.13*i)],.016,4),(1,1,1),0)
    return [(f'w_{k}_'+['metal','trim','glow','trim'][k],join(G[k]),[2,3,4,3][k]) for k in G]
