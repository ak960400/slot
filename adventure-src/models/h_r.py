from heroes import *
# ===== 궁수: 잘생긴 남자 =====
B=Body({'eyes/l-eye-height2-decr':.7,'eyes/r-eye-height2-decr':.7,'macrodetails/caucasian-male-young':.5,'macrodetails/asian-male-young':.5,'macrodetails/universal-male-young-averagemuscle-averageweight':.6,'macrodetails/universal-male-young-maxmuscle-averageweight':.4,'macrodetails/proportions/male-young-averagemuscle-averageweight-idealproportions':1,'head/head-oval':.35,'chin/chin-width-decr':.15,'chin/chin-jaw-drop-incr':.15,'eyes/l-eye-corner2-up':.3,'eyes/r-eye-corner2-up':.3,'eyes/l-eye-scale-incr':.2,'eyes/r-eye-scale-incr':.2,'eyebrows/eyebrows-trans-down':.2,'nose/nose-volume-decr':.35,'cheek/l-cheek-bones-incr':.3,'cheek/r-cheek-bones-incr':.3,'cheek/l-cheek-volume-decr':.35,'cheek/r-cheek-volume-decr':.35},2.0)
P=B.P; u=B.s/.12; parts=[]; Y=P['chest'][1]; hy=B.J['eye.L'][1]; hz=P['head'][2]
fc,ey=face(B,0xd8a888,0xb0706a,0x4a3820,0x3f9a6a,0,.0)
hands=cut(B.part('body',lambda c,w:np.abs(c[:,0])>.3*u),lambda p:np.abs(p[:,0])-P['wrist.l'][0]+.03*u); hands.col(C(0xd2a282)).ao(.5)
parts+=[('skin',join([*(lambda a,b:(a,decim(b,1800)))(*keepface(B,fc,0)),decim(hands,1800)]),0),('eye',ey,6)]
hl=hairline(B,.07,.0,-.065); S=[]
for p,n in zip(*scalp(B,230,hl)):
    x=(p-P['head'])/u; sg=np.sign(x[0]+.012+rng.normal(0,.01)); fr=x[2]>.05
    def d(q,n,sg=sg,fr=fr):
        k=max(0,n[1]); return [sg*k*(1. if fr else .7)+part_(q,B,sg,.07),-1.,-.35*k-.12 if fr else -1.1*k]
    pts,U=flow(B,p,n,d,.024*u,int(rng.integers(9,13)),.014*u,.3,.25,wav=.004*u); S.append((pts,.0125*u,.42,U))
parts.append(('hair',join([cap(B,.007*u,0x4a3a24,hl),hair(B,S,0x7a6038,0xd0b070)]),5))
# 가죽 외투
top=tights(B,*torso(B,.30,.06,P['hips'][1]-.03*u)); s,t=shell(top,.013*u,4,.01,.0045*u); s.col(C(0x2c3a30)); s.c*=(.7+.5*fbm(s.p,22))[:,None]; s.ao(.6); t.col(C(0x5a4426)); parts.append(('base',join([s,t]),1)); L=[]
for s,sg in(('.l',1),('.r',-1)): m=tights(B,limb(B,'upperarm'+s,'wrist'+s,.1,1.02),side(sg)); a,_=shell(m,.011*u,3,.006); a.col(C(0x3c3428)); a.c*=(.75+.4*fbm(a.p,24))[:,None]; L.append(a.ao(.6))
leg=tights(B,below(P['hips'][1]+.1*u),above(.1),lambda p:.35*u-np.abs(p[:,0])); s,_=shell(leg,.010*u,3,.01); s.col(C(0x2a2420)); s.c*=(.7+.5*fbm(s.p,25))[:,None]; L.append(s.ao(.6)); parts.append(('base2',join(L),1))
bt=tights(B,below(P['lowerleg.l'][1]-.03*u)); b,t=shell(bt,.018*u,5,.012,.006*u); b.p[:,1]=np.maximum(b.p[:,1],0); b.col(C(0x3a2818)).ao(.6); t.col(C(0x1e140c)); parts.append(('bootbase',join([b,t]),1))
sk=skirt(B,P['hips'][1]+.08*u,P['lowerleg.l'][1]-.08*u,(.195*u,.165*u),(.30*u,.29*u),(0,.75),36,11,.035,P['spine'][2]+.01,.85); sk.col(C(0x2c3a30)); sk.c*=(.5+.7*fbm(sk.p*[1,.4,1],10))[:,None]; parts+=[('base3',sk,1),('basetrim',edge(sk,.0055*u),3)]
# 가죽 끈과 화살통
def strap(a,b,off): 
    pts=[]; T=B.part('helper-tights',lambda c,w:np.abs(c[:,0])<.25*u); from scipy.spatial import cKDTree; K=cKDTree(T.p[:,:2]+0); n=T.n
    return None
a,tt=lathe([(.001,-.2),(.046,-.2),(.05,.17),(.057,.18),(.05,.185),(.001,.17)],12); R=axrot(np.array([0,0,1.]),-.5)@axrot(np.array([1.,0,0]),-.12); q=[rigid((a*u)@R.T+[-.02*u,Y+.06*u,P['chest'][2]-.165*u],tt,'chest',C(0x4a3018))]
for i in range(9): r=rng.uniform(0,.03);f=rng.uniform(0,6); o=np.array([r*np.cos(f),.17,r*np.sin(f)]); q.append(rigid(np.array(tube([o*u,(o+[0,.12,0])*u],.0035*u,4)[0])@R.T+[-.02*u,Y+.06*u,P['chest'][2]-.165*u],tube([o*u,(o+[0,.12,0])*u],.0035*u,4)[1],'chest',C(0x8a7a5a))); a2,t2=box((.022*u,.07*u,.004*u),(o+[0,.12,0])*u,.1); q.append(rigid(a2@R.T+[-.02*u,Y+.06*u,P['chest'][2]-.165*u],t2,'chest',C(0xa8a090)))
parts.append(('quiver',join(q),1))
# --- 장비 ---
def gem(c,r,b,sy=1.4): a,tt=hull([[0,sy,0],[0,-sy,0],[.75,0,0],[-.75,0,0],[0,0,.6],[0,0,-.4]]); return flat(rigid(a*r*u+np.array(c),tt,b))
ch=tights(B,*torso(B,.165,.10,P['hips'][1]+.05*u)); s,t=shell(ch,lambda p,n:.026*u,8,.012,.0055*u); s.ao(.6); parts.append(('a_0_metal',s,2)); ex=[t]; fz=P['chest'][2]+.135*u
for sg in(1,-1):
    for k in range(4): ex.append(rigid(*tube([[sg*x*u,Y+(.10-.06*k-x*.5)*u,fz+(.018-x*x*4)*u-.008*k*u] for x in np.linspace(.0,.12,6)],.0045*u,4),'chest'))
parts.append(('a_1_trim',join(ex),3)); parts.append(('a_2_glow',join([gem([0,Y+.115*u,fz+.03*u],.024,'chest')]),4)); ex=[]
for sg in(1,-1):
    for i in range(3): a0=np.array([sg*.07*u,Y+(.17-.05*i)*u,P['chest'][2]-.12*u]); ex.append(rigid(*spike(a0,a0+np.array([sg*(.16+.10*i),.26-.11*i,-.10])*u,.018*u,5,[0,.05*u,0]),'chest'))
parts.append(('a_3_trim',join(ex),3)); sm=[];st=[];sg_=[];sx=[]
for s,sg in(('.l',1),('.r',-1)):
    m,t=pauldron(B,s,.92,3 if sg>0 else 2,.05); sm.append(m);st.append(t); o=P['upperarm'+s]; w={'upperarm'+s:.55,'chest':.45}; sg_.append(gem(o+np.array([sg*.025,.045,.09])*u,.019,w))
    for i in range(3): a0=o+np.array([sg*(.0+.03*i),.08-.008*i,-.02])*u; sx.append(rigid(*spike(a0,a0+np.array([sg*(.10+.07*i),.17-.05*i,-.09])*u,.018*u,5,[0,.03,0]),w))
parts+=[('s_0_metal',join(sm).ao(.3),2),('s_1_trim',join(st),3),('s_2_glow',join(sg_),4),('s_3_trim',join(sx),3)]
gm=[];gt=[];gg=[];gx=[];fm=[];ft=[];fg_=[];fx=[];pm=[];pt=[];pg=[];px=[]
for s,sg in(('.l',1),('.r',-1)):
    m=tights(B,limb(B,'lowerarm'+s,'wrist'+s,.25,.98),side(sg)); a,t=shell(m,.021*u,4,.01,.005*u); gm.append(a);gt.append(t); h=cut(B.part('body',lambda c,w:c[:,0]*sg>.4*u),limb(B,'lowerarm'+s,'wrist'+s,.9,9)); a,_=shell(h,.005*u,1,.004,0,bsm=2); gm.append(decim(a,800)); e=P['lowerarm'+s]*.4+P['wrist'+s]*.6; gg.append(gem(e+[0,.06*u,0],.014,'lowerarm'+s,1))
    for i in range(2): q=e+np.array([-sg*.06*i,.03,-.04])*u; gx.append(rigid(*spike(q,q+np.array([-sg*.07,.06,-.09])*u,.012*u,5),'lowerarm'+s))
    m=tights(B,limb(B,'upperleg'+s,'lowerleg'+s,.30,.84),side(sg),lambda p:np.maximum((p[:,0]*sg-.06*u),p[:,2]-P['upperleg'+s][2]-.025*u)); a,t=shell(m,.024*u,6,.01,.0052*u); pm.append(a);pt.append(t); k=P['lowerleg'+s]; a,tt=lathe([(.001,.026),(.03,.022),(.05,.006),(.055,-.01)],12); w={'lowerleg'+s:.5,'upperleg'+s:.5}; pm.append(rigid(a[:,[0,2,1]]*u*[1,1.3,1.1]+k+[0,.0,.07*u],tt[:,::-1],w)); pg.append(gem(k+[0,0,.10*u],.013,w)); q=P['upperleg'+s]*.45+k*.55+[sg*.07*u,0,0]; px.append(rigid(*spike(q,q+np.array([sg*.10,.08,-.05])*u,.016*u,5),'upperleg'+s))
    m=tights(B,below(P['lowerleg'+s][1]-.07*u),side(sg)); a,t=shell(m,.027*u,6,.01,.0058*u); a.p[:,1]=np.maximum(a.p[:,1],0); fm.append(a);ft.append(t); fg_.append(gem([P['foot'+s][0],P['lowerleg'+s][1]-.12*u,P['lowerleg'+s][2]+.07*u],.015,'lowerleg'+s)); q=np.array([P['foot'+s][0]+sg*.04*u,P['lowerleg'+s][1]-.12*u,P['foot'+s][2]]); fx.append(rigid(*spike(q,q+np.array([sg*.09,.10,-.09])*u,.015*u,5),'lowerleg'+s))
parts+=[('g_0_metal',join(gm).ao(.3),2),('g_1_trim',join(gt),3),('g_2_glow',join(gg),4),('g_3_trim',join(gx),3),('p_0_metal',join(pm).ao(.3),2),('p_1_trim',join(pt),3),('p_2_glow',join(pg),4),('p_3_trim',join(px),3),('f_0_metal',join(fm).ao(.4),2),('f_1_trim',join(ft),3),('f_2_glow',join(fg_),4),('f_3_trim',join(fx),3)]
wy=P['hips'][1]+.075*u; a,tt=lathe([(.158,-.024),(.17,-.018),(.17,.018),(.158,.024)],24,0); parts.append(('b_0_metal',rigid(a*[u,u,.82*u]+[0,wy,P['spine'][2]+.01],tt,'hips'),2)); z=P['spine'][2]+.148*u
a,tt=ring([0,wy,z],[0,0,1],.034*u,.008*u,8); parts.append(('b_1_trim',rigid(a,tt,'hips'),3)); parts.append(('b_2_glow',gem([0,wy,z+.004*u],.02,'hips',1),4)); ta=[]
for sg in(1,-1): Pp=np.array([[[(sg*.13+x*.035)*u,wy-.03*u-t*.2*u,P['spine'][2]+(.115+.02*t)*u] for x in(-1,0,1)] for t in np.linspace(0,1,5)]); p,t=grid(Pp); ta.append(rigid(p,t,{'hips':.7,'upperleg'+('.l' if sg>0 else '.r'):.3}))
parts.append(('b_3_trim',join(ta),3))
# 두건: 얼굴이 보이게
m=cut(B.part('body',lambda c,w:c[:,1]>P['head'][1]-.02),lambda p:np.maximum(p[:,1]-hy-.07*u,hz+.045*u-p[:,2])); s,t=shell(m,lambda p,n:.046*u+.012*u*ss(.0,.1*u,p[:,2]-hz),14,.012,.006*u); s.ao(.3); parts.append(('h_0_metal',s,1)); parts.append(('h_1_trim',t,3)); parts.append(('h_2_glow',gem([0,hy+.09*u,hz+.155*u],.018,'head'),4)); ex=[]
for sg in(1,-1):
    for i in range(3): a0=np.array([sg*.10*u,hy+(.075-.03*i)*u,hz+(.045-.03*i)*u]); ex.append(rigid(*tube(a0+np.array([[sg*.05*q,(.11-.045*i)*q,-.24*q] for q in np.linspace(0,1,6)])*u,.02*u*np.sin(np.linspace(.4,1,6)*np.pi)**.8+.001,5,.25),'head'))
parts.append(('h_3_trim',join(ex),3))
c=cloak(B,.15*u,.32*u,P['head'][1]-.12*u,.40*u,P['chest'][2]-.10*u,P['chest'][2]-.33*u,15,12,.03); c.col(C(0x1c2a22)); c.c*=(.45+.8*fbm(c.p*[1,.4,1],7))[:,None]; parts.append(('cape',c,1))
hd=[]; 
for k in range(3): a,tt=ring([0,P['head'][1]-(.055+.022*k)*u,P['chest'][2]+.0*u-.012*k*u],[0,1,.25],(.088+.018*k)*u,.026*u,20,(1,1)); hd.append(rigid(a,tt,'chest',C(0x1c2a22)*(1.2-.25*k)))
parts.append(('fur',join(hd),1))
parts+=weapon(B,'r')
save('out/hr.glb',B,parts,MATS)
