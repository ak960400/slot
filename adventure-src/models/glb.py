import numpy as np, json, struct, io
from mh import *
def tri(F):
    o=[]
    for f in F:
        o.append([f[0],f[1],f[2]]); 
        if len(f)==4: o.append([f[0],f[2],f[3]])
    return np.array(o,int)
def normals(p,t):
    n=np.zeros_like(p); a=np.cross(p[t[:,1]]-p[t[:,0]],p[t[:,2]]-p[t[:,0]])
    for k in range(3): np.add.at(n,t[:,k],a)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
def split(p,F,FT,UV,W,n=None):
    """uv 이음매에서 꼭짓점을 나눈다"""
    T=tri(F); TT=tri(FT); n=normals(p,T) if n is None else n
    k=T.reshape(-1)*200000+TT.reshape(-1); u,ix,inv=np.unique(k,return_index=True,return_inverse=True); vi=T.reshape(-1)[ix]; ti=TT.reshape(-1)[ix]
    return dict(p=p[vi],n=n[vi],uv=np.c_[UV[ti][:,0],1-UV[ti][:,1]],w=W[vi],t=inv.reshape(-1,3),vi=vi)
def write(path,P,meshes,mats,imgs,static=()):
    """P: 뼈 위치, meshes: [{name,p,n,uv,w,t,mat}], mats: glTF 재질, imgs:[(mime,bytes)]"""
    J={'asset':{'version':'2.0'},'scene':0,'scenes':[{'nodes':[0]}],'nodes':[],'meshes':[],'accessors':[],'bufferViews':[],'materials':mats,'skins':[],'buffers':[]}
    buf=bytearray()
    def bv(b,tgt=None):
        while len(buf)%4: buf.append(0)
        v={'buffer':0,'byteOffset':len(buf),'byteLength':len(b)}; 
        if tgt: v['target']=tgt
        buf.extend(b); J['bufferViews'].append(v); return len(J['bufferViews'])-1
    def acc(a,ct,ty,mm=0,norm=0,tgt=34962):
        d={'bufferView':bv(a.tobytes(),tgt),'componentType':ct,'count':len(a),'type':ty}
        if norm: d['normalized']=True
        if mm: d['min']=a.min(0).tolist(); d['max']=a.max(0).tolist()
        J['accessors'].append(d); return len(J['accessors'])-1
    ch={b:[] for b in BONES}; ch['Rig']=['root']
    for b in BONES[1:]: ch[KP[b]].append(b)
    ids={'Rig':0,**{b:i+1 for i,b in enumerate(BONES)}}; J['nodes']=[None]*(len(BONES)+1)
    for b,i in ids.items():
        nd={'name':b}
        if b!='Rig':
            par=KP[b]; pr,pt=(np.eye(3),np.zeros(3)) if par=='Rig' else (KN[par][0],P[par]); q=mq(pr.T@KN[b][0]); nd['translation']=(pr.T@(P[b]-pt)).tolist(); nd['rotation']=q.tolist()
        if ch[b]: nd['children']=[ids[c] for c in ch[b]]
        J['nodes'][i]=nd
    ib=[]
    for b in BONES: m=np.eye(4); m[:3,:3]=KN[b][0].T; m[:3,3]=-KN[b][0].T@P[b]; ib.append(m.T.reshape(-1))
    J['skins']=[{'joints':[ids[b] for b in BONES],'inverseBindMatrices':acc(np.array(ib,'<f4'),5126,'MAT4',tgt=None),'skeleton':1}]
    for m in meshes:
        w=m['w']; o=np.argsort(-w,1)[:,:4]; ww=np.take_along_axis(w,o,1); ww/=np.maximum(ww.sum(1,keepdims=True),1e-9); wi=np.round(ww*255).astype(int); wi[:,0]+=255-wi.sum(1)
        at={'POSITION':acc(m['p'].astype('<f4'),5126,'VEC3',1),'NORMAL':acc(np.c_[np.round(np.clip(m['n'],-1,1)*127),np.zeros(len(m['p']))].astype('i1'),5120,'VEC3',norm=1),'JOINTS_0':acc(o.astype('u1'),5121,'VEC4'),'WEIGHTS_0':acc(wi.astype('u1'),5121,'VEC4',norm=1)}
        J['bufferViews'][J['accessors'][at['NORMAL']]['bufferView']]['byteStride']=4
        if 'uv' in m: at['TEXCOORD_0']=acc(m['uv'].astype('<f4'),5126,'VEC2')
        if 'c' in m: at['COLOR_0']=acc(np.c_[np.round(np.clip(m['c'],0,1)*255),np.full(len(m['p']),255)].astype('u1'),5121,'VEC4',norm=1)
        J['meshes'].append({'name':m['name'],'primitives':[{'attributes':at,'indices':acc(m['t'].reshape(-1).astype('<u2' if len(m['p'])<65536 else '<u4'),5123 if len(m['p'])<65536 else 5125,'SCALAR',tgt=34963),'material':m.get('mat',0)}]})
        J['nodes'].append({'name':m['name'],'mesh':len(J['meshes'])-1,'skin':0}); J['nodes'][0]['children'].append(len(J['nodes'])-1)
    if imgs:
        J['images']=[{'mimeType':a,'bufferView':bv(b)} for a,b in imgs]; J['samplers']=[{'magFilter':9729,'minFilter':9987}]; J['textures']=[{'source':i,'sampler':0,**({'extensions':{'EXT_texture_webp':{'source':i}}} if a=='image/webp' else {})} for i,(a,b) in enumerate(imgs)]
        if any(a=='image/webp' for a,_ in imgs): J['extensionsUsed']=['EXT_texture_webp']
    while len(buf)%4: buf.append(0)
    J['buffers']=[{'byteLength':len(buf)}]; js=json.dumps(J,separators=(',',':')).encode(); js+=b' '*(-len(js)%4)
    open(path,'wb').write(struct.pack('<III',0x46546c67,2,28+len(js)+len(buf))+struct.pack('<II',len(js),0x4e4f534a)+js+struct.pack('<II',len(buf),0x4e4942)+bytes(buf))
