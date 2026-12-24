import numpy as np, json, gzip, struct, io, re
B='/home/claude/src3d/'; MD=B+'makehuman/makehuman/data/'; TD=B+'mpfb2/src/mpfb/data/targets/'
def load_obj():
    V=[];UV=[];F=[];FT=[];G=[];g=''
    for l in open(MD+'3dobjs/base.obj'):
        p=l.split()
        if not p: continue
        if p[0]=='v': V.append([float(x) for x in p[1:4]])
        elif p[0]=='vt': UV.append([float(x) for x in p[1:3]])
        elif p[0]=='g': g=p[1]
        elif p[0]=='f':
            a=[x.split('/') for x in p[1:]]; F.append([int(x[0])-1 for x in a]); FT.append([int(x[1])-1 if len(x)>1 and x[1] else 0 for x in a]); G.append(g)
    return np.array(V),np.array(UV),F,FT,np.array(G)
V0,UV0,F0,FT0,G0=load_obj()
def target(n):
    ix=[];d=[]
    for l in gzip.open(TD+n+'.target.gz','rt'):
        if l[0]=='#' or not l.strip(): continue
        p=l.split(); ix.append(int(p[0])); d.append([float(x) for x in p[1:4]])
    return np.array(ix,int),np.array(d)
def shape(ts):
    v=V0.copy()
    for n,w in ts.items():
        i,d=target(n); 
        if len(i): v[i]+=d*w
    return v
SK=json.load(open(MD+'rigs/default.mhskel')); WJ=json.load(open(MD+'rigs/default_weights.mhw'))['weights']
def joint(v,n): return v[SK['joints'][n]].mean(0)
def head(v,b): return joint(v,SK['bones'][b]['head'])
def tail(v,b): return joint(v,SK['bones'][b]['tail'])
def qm(q):
    x,y,z,w=q; return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def mq(m):
    t=np.trace(m)
    if t>0: s=np.sqrt(t+1)*2; q=[(m[2,1]-m[1,2])/s,(m[0,2]-m[2,0])/s,(m[1,0]-m[0,1])/s,s/4]
    else:
        i=int(np.argmax(np.diag(m))); j,k=(i+1)%3,(i+2)%3; s=np.sqrt(max(1e-12,1+m[i,i]-m[j,j]-m[k,k]))*2; q=[0,0,0,(m[k,j]-m[j,k])/s]; q[i]=s/4; q[j]=(m[j,i]+m[i,j])/s; q[k]=(m[k,i]+m[i,k])/s
    q=np.array(q); return q/np.linalg.norm(q)
def glbj(p):
    b=open(p,'rb').read(); l=struct.unpack('<I',b[12:16])[0]; return json.loads(b[20:20+l]),b[28+l:]
# KayKit 뼈대의 기본 자세
KJ,_=glbj('/home/claude/adv/dist/site/m/knight.glb'); KN={}; KP={}
def _w(i,p,m,t):
    n=KJ['nodes'][i]; r=m@qm(n.get('rotation',[0,0,0,1])); q=t+m@np.array(n.get('translation',[0,0,0]),float); KN[n['name']]=(r,q); KP[n['name']]=p
    for c in n.get('children',[]): _w(c,n['name'],r,q)
_w([i for i,n in enumerate(KJ['nodes']) if n['name']=='Rig'][0],None,np.eye(3),np.zeros(3))
BONES=['root','hips','spine','chest','head']+[f'{b}.{s}' for s in 'lr' for b in ['upperarm','lowerarm','wrist','hand','handslot','upperleg','lowerleg','foot','toes']]
def rotab(a,b):
    a=a/np.linalg.norm(a); b=b/np.linalg.norm(b); c=np.cross(a,b); d=a@b
    if d<-.9999: return -np.eye(3)
    K=np.array([[0,-c[2],c[1]],[c[2],0,-c[0]],[-c[1],c[0],0]]); return np.eye(3)+K+K@K/(1+d)
def axrot(ax,t):
    ax=ax/np.linalg.norm(ax); K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]); return np.eye(3)+np.sin(t)*K+(1-np.cos(t))*K@K
def pose(v,curl=(1.05,1.25,.8),spread=0):
    """MH A자세 -> KayKit 기본 자세(팔 수평, 다리 곧게). 손가락은 쥔 모양"""
    B_=SK['bones']; M={}; order=[]
    def rec(b):
        if b in M: return
        p=B_[b]['parent']
        if p: rec(p)
        Rp,tp=M[p] if p else (np.eye(3),np.zeros(3)); h=head(v,b); hp=Rp@h+tp; R=Rp
        s='l' if b.endswith('.L') else 'r'; sg=1 if s=='l' else -1; S=b[-2:]
        def seg(a,c,ka,kc): return head(v,c+S)-head(v,a+S), KN[kc+'.'+s][1]-KN[ka+'.'+s][1]
        k=b[:-2]
        if k=='upperarm01': a,c=seg('upperarm01','lowerarm01','upperarm','lowerarm'); R=rotab(a,c)
        elif k=='lowerarm01': a,c=seg('lowerarm01','wrist','lowerarm','wrist'); a=Rp@a; R=rotab(a,c)@Rp
        elif k=='upperleg01': a,c=seg('upperleg01','lowerleg01','upperleg','lowerleg'); c=c+np.array([sg*spread,0,0]); R=rotab(a,c)
        elif k=='lowerleg01': a,c=seg('lowerleg01','foot','lowerleg','foot'); R=rotab(a,c)
        elif k=='foot': R=np.eye(3)
        elif re.match(r'finger[2-5]-[123]$',k):
            i=int(k[-1])-1; ax=Rp@np.cross(tail(v,b)-h, head(v,'finger5-1'+S)-head(v,'finger2-1'+S)); 
            d=Rp@(tail(v,b)-h); lat=Rp@(head(v,'finger5-1'+S)-head(v,'finger2-1'+S)); R=axrot(lat,-sg*curl[i] if 0 else (curl[i]*(1 if s=='l' else -1)))@Rp
        elif re.match(r'finger1-[123]$',k):
            i=int(k[-1])-1; d=Rp@(tail(v,b)-h); to=Rp@(head(v,'finger3-1'+S)-h); down=Rp@np.cross(head(v,'finger2-1'+S)-head(v,'wrist'+S),head(v,'finger5-1'+S)-head(v,'wrist'+S))*sg; R=axrot(np.cross(d,down),[.35,.45,.5][i])@Rp
        M[b]=(R,hp-R@h)
    for b in B_: rec(b)
    out=np.zeros_like(v); ws=np.zeros(len(v))
    for b,wl in WJ.items():
        if b not in M: continue
        i=np.array([int(x[0]) for x in wl],int); w=np.array([x[1] for x in wl])
        if not len(i): continue
        R,t=M[b]; out[i]+=w[:,None]*(v[i]@R.T+t); ws[i]+=w
    ok=ws>1e-6; out[ok]/=ws[ok,None]; J={b:M[b][0]@head(v,b)+M[b][1] for b in B_}; J.update({b+'_t':M[b][0]@tail(v,b)+M[b][1] for b in B_})
    # 관절 표시점과 도우미는 가장 가까운 몸을 따라가도록 그대로 둔다
    out[~ok]=v[~ok]; return out,J,M
def kbones(n):
    s=n[-2:].lower() if n[-2:] in('.L','.R') else ''; k=n[:-2] if s else n
    if k in('root','pelvis'): return {'hips':1}
    if k in('spine05','spine04'): return {'spine':1} if k=='spine04' else {'hips':.5,'spine':.5}
    if k in('spine03',): return {'spine':.45,'chest':.55}
    if k in('spine02','spine01','breast','clavicle'): return {'chest':1}
    if k=='shoulder01': return {'chest':.55,'upperarm'+s:.45}
    if k=='neck01': return {'chest':.65,'head':.35}
    if k=='neck02': return {'chest':.3,'head':.7}
    if k.startswith('upperarm'): return {'upperarm'+s:1}
    if k.startswith('lowerarm'): return {'lowerarm'+s:1}
    if k.startswith(('wrist','finger','metacarpal')): return {'hand'+s:1}
    if k.startswith('upperleg'): return {'upperleg'+s:1}
    if k.startswith('lowerleg'): return {'lowerleg'+s:1}
    if k=='foot': return {'foot'+s:1}
    if k.startswith('toe'): return {'toes'+s:1}
    return {'head':1}
BI={b:i for i,b in enumerate(BONES)}
def weights():
    W=np.zeros((len(V0),len(BONES)))
    for b,wl in WJ.items():
        for k,f in kbones(b).items():
            for i,w in wl: W[int(i),BI[k]]+=w*f
    s=W.sum(1,keepdims=True); return np.where(s>0,W/np.maximum(s,1e-9),0)
def rig(J):
    P={'root':np.zeros(3),'hips':(J['upperleg01.L']+J['upperleg01.R'])/2+[0,.25,0],'spine':J['spine04'],'chest':J['spine02'],'head':J['neck03']}
    for s,S in(('l','.L'),('r','.R')):
        P.update({'upperarm.'+s:J['upperarm01'+S],'lowerarm.'+s:J['lowerarm01'+S],'wrist.'+s:J['wrist'+S],'hand.'+s:J['wrist'+S]*.6+J['finger3-1'+S]*.4,'handslot.'+s:J['finger3-1'+S]*.5+J['finger3-3'+S]*.5,'upperleg.'+s:J['upperleg01'+S],'lowerleg.'+s:J['lowerleg01'+S],'foot.'+s:J['foot'+S],'toes.'+s:J['toe2-1'+S]})
    return P
