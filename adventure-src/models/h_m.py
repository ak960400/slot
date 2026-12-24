from heroes import *
# ===== 마법사: 아리따운 여자 =====
B=Body({'eyes/l-eye-height2-decr':.35,'eyes/r-eye-height2-decr':.35,'macrodetails/caucasian-female-young':.5,'macrodetails/asian-female-young':.5,'macrodetails/universal-female-young-averagemuscle-averageweight':.75,'macrodetails/universal-female-young-averagemuscle-minweight':.25,'macrodetails/proportions/female-young-averagemuscle-averageweight-idealproportions':1,'torso/measure-waist-circ-decr':.35,'head/head-oval':.5,'chin/chin-width-decr':.35,'chin/chin-triangle':.3,'eyes/l-eye-scale-incr':.45,'eyes/r-eye-scale-incr':.45,'eyes/l-eye-corner2-up':.3,'eyes/r-eye-corner2-up':.3,'nose/nose-volume-decr':.4,'nose/nose-scale-horiz-decr':.25,'mouth/mouth-upperlip-volume-incr':.4,'mouth/mouth-lowerlip-volume-incr':.45,'cheek/l-cheek-bones-incr':.2,'cheek/r-cheek-bones-incr':.2,'mouth/mouth-scale-horiz-decr':.15},1.93)
P=B.P; u=B.s/.12; parts=[]; Y=P['chest'][1]; hy=B.J['eye.L'][1]; hz=P['head'][2]
fc,ey=face(B,0xe2b498,0xa83a42,0x3a2a30,0x8a4ad0,1,0)
hands=cut(B.part('body',lambda c,w:np.abs(c[:,0])>.3*u),lambda p:np.abs(p[:,0])-P['wrist.l'][0]+.05*u); hands.col(C(0xdcae92)).ao(.5)
chst=cut(B.part('body',lambda c,w:(c[:,1]>Y)&(np.abs(c[:,0])<.26*u)&(c[:,1]<P['head'][1]-.02*u)&(w[:,BI['head']]<.7)),lambda p:np.minimum(p[:,1]-Y-.155*u+.12*u*np.exp(-(p[:,0]/(.05*u))**2),.22*u-np.abs(p[:,0]))); chst.col(C(0xe0b296)).ao(.4)
parts+=[('skin',join([*(lambda a,b:(a,decim(b,1800)))(*keepface(B,fc,0)),decim(hands,1800),decim(chst,1200)]),0),('eye',ey,6)]
# 긴 생머리에 물결, 은빛 도는 짙은 보라
hl=hairline(B,.07,.0,-.065); S=[]
for p,n in zip(*scalp(B,230,hl)):
    x=(p-P['head'])/u; sg=np.sign(x[0]+rng.normal(0,.012)); fr=x[2]>.045
    def d(q,n,sg=sg,fr=fr,x=x):
        r=(q-P['head'])/u; k=max(0,n[1])
        if r[1]<-.05: return [-sg*(.35 if abs(r[0])>.10 else 0),-1.,(.5 if r[2]>.0 and r[1]<-.09 else -.55 if r[2]<=0 and r[1]>-.16 else -.1)]
        return [sg*k*1.1+part_(q,B,sg,.078),-1.,-.9*k if not fr else -.45*k-.25]
    pts,U=flow(B,p,n,d,.034*u,int(rng.integers(13,18)),.017*u,.35,.22,wav=.0065*u); S.append((pts,.0135*u,.4,U))
parts.append(('hair',join([cap(B,.007*u,0x201626,hl),hair(B,S,0x2c1c38,0x7a5a92)]),5))
# 로브: 몸에 붙는 윗옷 + 긴 치마(앞트임) + 넓은 소매
top=tights(B,lambda p:.185*u-np.abs(p[:,0]),lambda p:Y+.20*u-p[:,1]+.55*np.maximum(0,np.abs(p[:,0])-.05*u)-1.1*np.maximum(0,.075*u-np.abs(p[:,0]))*(p[:,2]>P['chest'][2]),above(P['hips'][1]-.03*u)); s,t=shell(top,.017*u,4,.008,.005*u); s.col(C(0x33204a)); s.c*=(.75+.4*fbm(s.p,20))[:,None]; s.ao(.6); t.col(C(0xa8823a)); parts+=[('base',s,1)]; gold=[t]
leg=tights(B,below(P['hips'][1]+.06*u),lambda p:.35*u-np.abs(p[:,0])); s,_=shell(leg,.007*u,3,.006); s.p[:,1]=np.maximum(s.p[:,1],.0); s.col(C(0x1c1422)).ao(.5); parts.append(('base2',s,1))
sk=skirt(B,P['hips'][1]+.10*u,.07*u,(.165*u,.14*u),(.36*u,.34*u),(.42,.5),44,15,.045,P['spine'][2]+.012,.8); sk.col(C(0x33204a)); t=np.clip((P['hips'][1]-sk.p[:,1])/P['hips'][1],0,1); sk.c=mix(sk.c,np.broadcast_to(C(0x5a2a6a),sk.c.shape),ss(.5,1,t)); sk.c*=(.55+.65*fbm(sk.p*[1,.3,1],10))[:,None]; parts.append(('base3',sk,1)); gold.append(edge(sk,.0065*u))
g0=len(gold)
for s,sg in(('.l',1),('.r',-1)):
    a=P['upperarm'+s]; w=P['wrist'+s]; R=[];Wt=[]
    for i in range(12):
        t=i/11; x=a+(w-a)*(.12+.92*t); r=(.058+.012*t+.075*max(0,t-.45)**1.3*2.4)*u; dr=.17*u*max(0,t-.45)**1.5*2.2
        R.append([x+[0,np.cos(q)*r-dr*(.5-.5*np.cos(q))-.0,np.sin(q)*r*.9] for q in np.arange(16)/16*2*np.pi]); W=np.zeros(len(BONES)); e=ss(.42,.6,t); W[BI['upperarm'+s]]=1-e; W[BI['lowerarm'+s]]=e; Wt+=[W]*16
    p,t=grid(np.array(R),1); m=M(p,t if sg<0 else t[:,::-1],np.array(Wt)); m.col(C(0x33204a)); m.c*=(.6+.55*fbm(m.p*[1,1,1],14))[:,None]; parts.append(('base4'+s[1],m,1)); gold.append(edge(m,.006*u))
parts.append(('basetrim',join(gold),3))
# --- 장비 ---
bd=tights(B,lambda p:.15*u-np.abs(p[:,0]),lambda p:Y+.075*u-p[:,1]+.5*np.abs(p[:,0])*(p[:,2]>P['chest'][2]),above(P['hips'][1]+.07*u)); s,t=shell(bd,.022*u,6,.01,.0055*u); s.ao(.6); parts.append(('a_0_metal',s,2)); ex=[t]
fz=P['chest'][2]+.125*u
for sg in(1,-1):
    for k in range(3): ex.append(rigid(*tube([[sg*x*u,Y+(-.03-.05*k+x*.55)*u,fz-(x*x*3.0)*u+(-.012*k)*u+.012] for x in np.linspace(.01,.11,6)],.0042*u,4),'chest'))
parts.append(('a_1_trim',join(ex),3))
def gem(c,r,b,sy=1.4): a,tt=hull([[0,sy,0],[0,-sy,0],[.75,0,0],[-.75,0,0],[0,0,.6],[0,0,-.4]]); return flat(rigid(a*r*u+np.array(c),tt,b))
parts.append(('a_2_glow',join([gem([0,Y+.075*u,fz+.03*u],.03,'chest'),gem([0,Y-.05*u,fz+.01*u],.017,'chest')]),4))
ex=[]
for sg in(1,-1):
    for i in range(4): a0=np.array([sg*.05*u,Y+(.18-.04*i)*u,P['chest'][2]-.10*u]); b0=a0+np.array([sg*(.10+.09*i),.40-.12*i,-.12])*u; ex.append(rigid(*spike(a0,b0,.017*u,5,[sg*.08*u,0,-.02]),'chest'))
parts.append(('a_3_trim',join(ex),3))
sm=[];st=[];sg_=[];sx=[]
for s,sg in(('.l',1),('.r',-1)):
    m,t=pauldron(B,s,.86,2,.35); sm.append(m);st.append(t); o=P['upperarm'+s]; w={'upperarm'+s:.55,'chest':.45}; sg_.append(gem(o+np.array([sg*.02,.045,.085])*u,.02,w))
    for i in range(4): a0=o+np.array([sg*(.0+.02*i),.075-.004*i,-.035+.012*i])*u; sx.append(rigid(*tube(a0+np.array([[sg*(.10+.05*i)*q,.24*q-.09*i*q*q,-.09*q] for q in np.linspace(0,1,6)])*u,.02*u*np.sin(np.linspace(.35,1,6)*np.pi)**.8+.001,5,.3),w))
parts+=[('s_0_metal',join(sm).ao(.3),2),('s_1_trim',join(st),3),('s_2_glow',join(sg_),4),('s_3_trim',join(sx),3)]
gm=[];gt=[];gg=[];gx=[];fm=[];ft=[];fg_=[];fx=[]
for s,sg in(('.l',1),('.r',-1)):
    m=cut(B.part('body',lambda c,w:c[:,0]*sg>.3*u),limb(B,'lowerarm'+s,'wrist'+s,.55,1.1)); a,t=shell(m,.012*u,3,.006,.0045*u); gm.append(decim(a,500)); gt.append(t); gg.append(gem(P['wrist'+s]+[-sg*.03*u,.045*u,0],.013,'lowerarm'+s,1)); 
    for i in range(3): q=P['wrist'+s]+np.array([-sg*(.02+.035*i),.03,-.02])*u; gx.append(rigid(*spike(q,q+np.array([-sg*.05,.06,-.05])*u,.009*u,4),'lowerarm'+s))
    m=tights(B,below(P['lowerleg'+s][1]-.02*u),side(sg)); a,t=shell(m,.018*u,5,.008,.0055*u); a.p[:,1]=np.maximum(a.p[:,1],0); fm.append(a);ft.append(t); fg_.append(gem([P['foot'+s][0],P['lowerleg'+s][1]-.05*u,P['lowerleg'+s][2]+.07*u],.016,'lowerleg'+s))
    for i in range(2): q=np.array([P['foot'+s][0]+sg*.04*u,P['lowerleg'+s][1]-(.05+.09*i)*u,P['foot'+s][2]+.02*u]); fx.append(rigid(*spike(q,q+np.array([sg*.07,.11,-.07])*u,.013*u,5),'lowerleg'+s))
parts+=[('g_0_metal',join(gm),2),('g_1_trim',join(gt),3),('g_2_glow',join(gg),4),('g_3_trim',join(gx),3),('f_0_metal',join(fm).ao(.4),2),('f_1_trim',join(ft),3),('f_2_glow',join(fg_),4),('f_3_trim',join(fx),3)]
# 다리 장비 = 치마 위 덧치마 판
pm=[];pt=[];pg=[];px=[]
for sg,s in((1,'.l'),(-1,'.r')):
    for k in range(3):
        a0=sg*(1.05+.62*k); Pp=np.array([[[np.sin(a0+q*(.27+.03*t*8/8))*(.145+.115*t)*u,P['hips'][1]+(.085-(.34-.04*k)*t)*u,np.cos(a0+q*.28)*(.125+.12*t)*u+P['spine'][2]+.014] for q in(-1,-.5,0,.5,1)] for t in np.linspace(0,1,6)]); p,t=grid(Pp); w={'hips':.6,'upperleg'+s:.4}; m=rigid(p,t,w); a,_=m,0; pm.append(m); pt.append(M(*(lambda e:(e.p,e.t,rigid(e.p,e.t,w).w))(edge(m,.0055*u))))
    pg.append(gem([sg*.21*u,P['hips'][1]-.10*u,P['spine'][2]+.07*u],.016,'hips')); q=np.array([sg*.17*u,P['hips'][1]+.05*u,P['spine'][2]]); px+=[rigid(*spike(q,q+np.array([sg*.14,.06-.09*i,-.05*i])*u,.014*u,5),'hips') for i in range(3)]
parts+=[('p_0_metal',join(pm),2),('p_1_trim',join(pt),3),('p_2_glow',join(pg),4),('p_3_trim',join(px),3)]
wy=P['hips'][1]+.095*u; a,tt=lathe([(.128,-.026),(.140,-.02),(.140,.02),(.128,.026)],24,0); parts.append(('b_0_metal',rigid(a*[u,u,.86*u]+[0,wy,P['spine'][2]+.012],tt,'hips'),2)); z=P['spine'][2]+.125*u
a,tt=ring([0,wy,z],[0,0,1],.036*u,.008*u,14); parts.append(('b_1_trim',rigid(a,tt,'hips'),3)); parts.append(('b_2_glow',gem([0,wy,z+.005*u],.024,'hips',1),4))
Pp=np.array([[[x*.055*(1-.4*t*t)*u,wy-.03*u-t*.5*u,z+.004+.16*t*u] for x in(-1,0,1)] for t in np.linspace(0,1,8)]); p,t=grid(Pp); w=np.zeros((len(p),len(BONES))); q=np.repeat(np.linspace(0,1,8),3); w[:,BI['hips']]=1-.6*q; w[:,BI['upperleg.l']]=.3*q; w[:,BI['upperleg.r']]=.3*q; m=M(p,t,w); parts.append(('b_3_trim',m,3))
# 머리 장비: 티아라
def tia(q,lift=0): return [np.sin(q)*.082*u,hy+(.062-.03*(1-np.cos(q))*.9)*u+lift,hz+.022*u+np.cos(q)*.098*u]
parts.append(('h_0_metal',rigid(*tube([tia(q) for q in np.linspace(-2.0,2.0,21)],.0075*u,6,1.8),'head'),2)); ex=[]
for i in range(-4,5): q=i*.24; a0=np.array(tia(q)); L=(.105-.017*abs(i))*u; ex.append(rigid(*spike(a0,a0+np.array([np.sin(q)*.022,L/u,np.cos(q)*.012-.01])*u,.0085*u,5),'head'))
parts.append(('h_1_trim',join(ex),3)); parts.append(('h_2_glow',join([gem(np.array(tia(0))+[0,-.004,.012*u],.016,'head')]+[gem(np.array(tia(q))+[0,.03*u,.0],.008,'head') for q in(-.5,.5,-.25,.25)]),4)); ex=[]
for sg in(1,-1):
    for i in range(3): a0=np.array(tia(sg*(1.0+.32*i))); ex.append(rigid(*tube(a0+np.array([[sg*(.05+.035*i)*np.sin(q*1.5),(.20-.05*i)*q,-.12*q] for q in np.linspace(0,1,7)])*u,.012*u*(1-np.linspace(0,1,7)**2)+.001,5),'head'))
parts.append(('h_3_trim',join(ex),3))
c=cloak(B,.15*u,.33*u,P['head'][1]-.13*u,.20*u,P['chest'][2]-.085*u,P['chest'][2]-.36*u,15,13,.035); c.col(C(0x24163a)); c.c*=(.45+.8*fbm(c.p*[1,.4,1],7))[:,None]; parts+=[('cape',c,1),('capetrim',edge(c,.006*u),3)]
parts+=weapon(B,'m')
save('out/hm.glb',B,parts,MATS)
