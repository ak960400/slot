from heroes import *
# ===== 전사: 근육질 남자 =====
B=Body({'eyes/l-eye-height2-decr':.7,'eyes/r-eye-height2-decr':.7,'macrodetails/caucasian-male-young':.85,'macrodetails/asian-male-young':.15,'macrodetails/universal-male-young-maxmuscle-averageweight':1,'macrodetails/proportions/male-young-maxmuscle-averageweight-idealproportions':.7,'torso/torso-vshape-incr':.5,'torso/torso-muscle-pectoral-incr':.5,'torso/measure-shoulder-dist-incr':.3,'chin/chin-width-incr':.35,'chin/chin-jaw-drop-incr':.2,'head/head-square':.25,'eyebrows/eyebrows-trans-down':.35,'nose/nose-hump-incr':.15,'cheek/l-cheek-bones-incr':.35,'cheek/r-cheek-bones-incr':.35,'cheek/l-cheek-volume-decr':.3,'cheek/r-cheek-volume-decr':.3},2.06)
P=B.P; u=B.s/.12; parts=[]
fc,ey=face(B,0xc08a6a,0xa86a5a,0x24160f,0x5a86a8,0,.8)
f0,f1=keepface(B,fc,0); neck=join([f0,decim(f1,1500)])
arms=cut(B.part('body',lambda c,w:np.abs(c[:,0])>.12*u),lambda p:np.abs(p[:,0])-.17*u); arms.col(C(0xb98262)); arms.c*=(.92+.16*fbm(arms.p,30))[:,None]; arms.ao(.6)
arms=decim(arms,3000); parts+=[('skin',join([neck,arms]),0),('eye',ey,6)]
# 머리: 뒤로 넘긴 짧은 머리 + 턱수염 느낌은 칠로
hl=hairline(B,.074,.012,-.06); S=[]
for p,n in zip(*scalp(B,200,hl)):
    x=(p-P['head'])/u; pts,U=flow(B,p,n,lambda q,x=x:[x[0]*1.6,.25 if x[2]>.05 else -.35,-1.],.017*u,int(rng.integers(6,9)),.017*u*(1.25 if x[2]>.05 else .8),.5,.35); S.append((pts,.0115*u,.4,U))
parts.append(('hair',join([cap(B,.006*u,0x1c120c,hl),hair(B,S,0x24160e,0x4a3020)]),5))
# 기본 옷: 민소매 누비옷, 바지, 장화
Y=P['chest'][1]; g=tights(B,*torso(B,.205,.05,P['hips'][1]-.03*u)); s,t=shell(g,.012*u,4,.012,.0045*u); s.col(C(0x3a2c26)); q=np.abs(np.sin(s.p[:,1]*62))**.5*np.abs(np.sin(np.arctan2(s.p[:,0],s.p[:,2])*11))**.3; s.c*=(.6+.5*q)[:,None]; s.ao(.5); t.col(C(0x1c1410)); parts.append(('base',join([s,t]),1))
leg=tights(B,below(P['hips'][1]+.1*u),above(.1),lambda p:.35*u-np.abs(p[:,0])); s,_=shell(leg,.010*u,3,.01); s.col(C(0x2e2a2c)); s.c*=(.7+.5*fbm(s.p,25))[:,None]; s.ao(.6); parts.append(('base2',s,1))
bt=tights(B,below(.36*u)); b,bt2=shell(bt,lambda p,n:.022*u,5,.012,.006*u); b.p[:,1]=np.maximum(b.p[:,1],0); b.col(C(0x30221a)).ao(.6); bt2.col(C(0x1a120e)); parts.append(('bootbase',join([b,bt2]),1))
sk=skirt(B,P['hips'][1]+.06*u,P['lowerleg.l'][1]+.2*u,(.2*u,.165*u),(.245*u,.215*u),None,34,7,.03); sk.col(C(0x4a1c18)); sk.c*=(.55+.6*fbm(sk.p,9))[:,None]; parts.append(('base3',sk,1))
# --- 갑옷 ---
def cu(p,n):
    y=(p[:,1]-Y)/u; return .03*u+.012*u*ss(.0,.2,y)*(n[:,2]>0)+.004*u*np.sin(np.abs(p[:,0])/u*30)*0
ch=tights(B,*torso(B,.178,.055,P['hips'][1]+.035*u)); s,t=shell(ch,cu,9,.016,.0075*u); s.ao(.5); parts.append(('a_0_metal',s,2))
extra=[t]
for sx in(1,-1):          # 가슴 갈비 장식
    for i in range(3): y0=Y+.03*u-.055*u*i; a,tt=tube([[sx*x*u,y0+(.045*x/.15+.008)*u,(.168-.35*x*x/.15-.006*i)*u+P['chest'][2]+.03*u] for x in np.linspace(.015,.135,7)],.006*u,5); extra.append(rigid(a,tt,'chest'))
parts.append(('a_1_trim',join(extra),3))
a,tt=hull([[0,.055,.0],[0,-.075,0],[.038,0,0],[-.038,0,0],[0,.0,.028],[0,0,-.02]]); parts.append(('a_2_glow',flat(rigid(a*u+[0,Y+.16*u,.187*u+P['chest'][2]],tt,'chest')),4))
ex=[]
for sx in(1,-1):
    for i in range(3): ex.append(rigid(*spike([sx*(.06+.03*i)*u,Y+(.17-.055*i)*u,P['chest'][2]-.13*u],[sx*(.17+.11*i)*u,Y+(.42-.13*i)*u,P['chest'][2]-.30*u],.022*u,6,[0,.07*u,-.03]),'chest'))
parts.append(('a_3_trim',join(ex),3))
sh=[pauldron(B,s,1.12,3,.12) for s in('.l','.r')]; parts+=[('s_0_metal',join([x[0] for x in sh]).ao(.3),2),('s_1_trim',join([x[1] for x in sh]),3)]
gl=[];ex=[]
for s,sg in(('.l',1),('.r',-1)):
    o=P['upperarm'+s]; w={'upperarm'+s:.55,'chest':.45}
    a,tt=hull([[0,.03,0],[0,-.03,0],[.022,0,0],[-.022,0,0],[0,0,.022],[0,0,-.022]]); gl.append(flat(rigid(a*u+o+[sg*.03*u,.055*u,.115*u],tt,w)))
    for i in range(3): ex.append(rigid(*spike(o+np.array([sg*(.0+.035*i),.105-.008*i,-.03])*u,o+np.array([sg*(.07+.12*i),.33-.075*i,-.06])*u,.026*u,6,[sg*-.03,.05,0]),w))
parts+=[('s_2_glow',join(gl),4),('s_3_trim',join(ex),3)]
gm=[];gt=[];gg=[];gx=[];pm=[];pt=[];pg=[];px=[];fm=[];ft=[];fg_=[];fx=[]
for s,sg in(('.l',1),('.r',-1)):
    m=tights(B,limb(B,'lowerarm'+s,'wrist'+s,.12,.92),side(sg)); a,t=shell(m,lambda p,n,s=s:.014*u+.022*u*ss(.0,1,1-((p-P['lowerarm'+s])@(P['wrist'+s]-P['lowerarm'+s]))/np.sum((P['wrist'+s]-P['lowerarm'+s])**2)),4,.012,.006*u); gm.append(a);gt.append(t)
    h=cut(B.part('body',lambda c,w:c[:,0]*sg>.4*u),limb(B,'lowerarm'+s,'wrist'+s,.86,9)); a,_=shell(h,.006*u,1,.004,0,bsm=2); gm.append(decim(a,900))
    e=P['lowerarm'+s]; a,tt=hull([[0,.03,0],[0,-.03,0],[.022,0,0],[-.022,0,0],[0,0,.018],[0,0,-.02]]); gg.append(flat(rigid(a[:,[1,0,2]]*u*.9+e*.45+P['wrist'+s]*.55+[0,.062*u,0],tt[:,::-1],'lowerarm'+s)))
    for i in range(3): q=e+(P['wrist'+s]-e)*(.2+.2*i); gx.append(rigid(*spike(q+[0,.03*u,-.045*u],q+np.array([-sg*.05,.09,-.13])*u*(1.2-.2*i),.014*u,5,[0,.01,0]),'lowerarm'+s))
    m2=tights(B,limb(B,'upperleg'+s,'lowerleg'+s,.40,.86),side(sg),lambda p:np.maximum((p[:,0]*sg-.05*u),p[:,2]-P['upperleg'+s][2]-.02*u)); a,t=shell(m2,.03*u,6,.012,.006*u); pm.append(a);pt.append(t)
    k=P['lowerleg'+s]; a,tt=lathe([(.001,.03),(.035,.026),(.06,.008),(.066,-.012)],12); a=a[:,[0,2,1]]*u; tt=tt[:,::-1]; pm.append(rigid(a*[1,1.25,1.1]+k+[0,.0,.085*u],tt,{'lowerleg'+s:.5,'upperleg'+s:.5})); a,tt=ring(k+[0,0,.075*u],[0,0,1],.066*u,.006*u,14,(1,1.25)); pt.append(rigid(a,tt,{'lowerleg'+s:.5,'upperleg'+s:.5}))
    a,tt=hull([[0,.024,0],[0,-.024,0],[.016,0,0],[-.016,0,0],[0,0,.016],[0,0,-.01]]); pg.append(flat(rigid(a*u+k+[0,0,.118*u],tt,{'lowerleg'+s:.5,'upperleg'+s:.5})))
    for i in range(2): px.append(rigid(*spike(P['upperleg'+s]*(1-.35-.25*i)+k*(.35+.25*i)+[sg*.09*u,0,0],P['upperleg'+s]*(1-.3-.25*i)+k*(.3+.25*i)+[sg*.2*u,.07*u,-.04*u],.02*u,5),'upperleg'+s))
    m=tights(B,below(P['lowerleg'+s][1]-.09*u),side(sg)); a,t=shell(m,lambda p,n:.032*u,6,.012,.0065*u); a.p[:,1]=np.maximum(a.p[:,1],0); fm.append(a);ft.append(t)
    a,tt=tube([[P['foot'+s][0],.10*u+(P['lowerleg'+s][1]-.24*u)*q,P['foot'+s][2]+(.075-.0*q)*u+.02*u*q] for q in np.linspace(0,1,6)],.008*u,5); ft.append(rigid(a,tt,'lowerleg'+s))
    a,tt=hull([[0,.028,0],[0,-.028,0],[.018,0,0],[-.018,0,0],[0,0,.016],[0,0,-.01]]); fg_.append(flat(rigid(a*u+[P['foot'+s][0],P['lowerleg'+s][1]-.14*u,P['lowerleg'+s][2]+.075*u],tt,'lowerleg'+s)))
    fx.append(rigid(*spike(P['toes'+s]+[0,.02*u,.03*u],P['toes'+s]+[0,.05*u,.17*u],.024*u,5),'toes'+s)); fx.append(rigid(*spike([P['foot'+s][0]+sg*.05*u,P['lowerleg'+s][1]-.13*u,P['foot'+s][2]],[P['foot'+s][0]+sg*.15*u,P['lowerleg'+s][1]+.0*u,P['foot'+s][2]-.08*u],.02*u,5),'lowerleg'+s))
parts+=[('g_0_metal',join(gm).ao(.3),2),('g_1_trim',join(gt),3),('g_2_glow',join(gg),4),('g_3_trim',join(gx),3),('p_0_metal',join(pm).ao(.3),2),('p_1_trim',join(pt),3),('p_2_glow',join(pg),4),('p_3_trim',join(px),3),('f_0_metal',join(fm).ao(.4),2),('f_1_trim',join(ft),3),('f_2_glow',join(fg_),4),('f_3_trim',join(fx),3)]
# 허리띠
wy=P['hips'][1]+.055*u; a,tt=lathe([(.168,-.028),(.18,-.022),(.18,.022),(.168,.028)],24,0); a=a*[u,u,.82*u]+[0,wy,P['spine'][2]+.012]; parts.append(('b_0_metal',rigid(a,tt,'hips'),2))
z=P['spine'][2]+.155*u; a,tt=hull([[.06,.045,0],[-.06,.045,0],[.045,-.05,0],[-.045,-.05,0],[0,.06,0],[0,-.075,0],[0,0,.028]]); parts.append(('b_1_trim',flat(rigid(a*u+[0,wy,z],tt,'hips')),3))
a,tt=lathe([(.001,.012),(.018,.008),(.026,0)],8); parts.append(('b_2_glow',flat(rigid(a[:,[0,2,1]]*u+[0,wy,z+.022*u],tt[:,::-1],'hips')),4))
ta=[]
for sx in(1,-1,0):
    Pp=np.array([[[(sx*.105+x*(.04 if sx else .05)*(1-.35*t*t))*u,wy-.035*u-t*(.24 if sx else .36)*u,z+(.0 if sx==0 else -.03)*u+.03*u*t+.004] for x in(-1,0,1)] for t in np.linspace(0,1,6)]); p,t=grid(Pp); ta.append(M(p,t,rigid(p,t,{'hips':.7,'upperleg'+('.l' if sx>=0 else '.r'):.3}).w))
parts.append(('b_3_trim',join(ta),3))
# 투구: 얼굴이 보이는 열린 투구
hy=B.J['eye.L'][1]; hz=P['head'][2]; m=cut(B.part('body',lambda c,w:c[:,1]>P['head'][1]),lambda p:np.maximum(p[:,1]-hy-.05*u,np.minimum(hz+.03*u-p[:,2],p[:,1]-hy+.08*u))); s,t=shell(m,.027*u,14,.012,.0075*u,bsm=20); s.ao(.3); parts.append(('h_0_metal',s,2))
a,tt=tube([[0,hy+.045*u+.17*u*np.sin(q),hz+.0*u+.015+.128*u*np.cos(q)] for q in np.linspace(.12,2.6,12)],.012*u,6,2.2); parts.append(('h_1_trim',join([t,rigid(a,tt,'head')]),3))
a,tt=hull([[0,.04,0],[0,-.045,0],[.022,0,0],[-.022,0,0],[0,0,.02],[0,0,-.01]]); parts.append(('h_2_glow',flat(rigid(a*u+[0,hy+.085*u,hz+.137*u],tt,'head')),4))
hx=[]
for sx in(1,-1): hx.append(rigid(*tube([[sx*(.105+.055*np.sin(q*2.6))*u,hy+(.085+.11*q)*u,hz+(.03-.26*q)*u] for q in np.linspace(0,1,9)],.026*u*(1-np.linspace(0,1,9)**1.5)+.002,7),'head'))
parts.append(('h_3_trim',join(hx),3))
# 망토 (털깃)
c=cloak(B,.17*u,.36*u,P['head'][1]-.10*u,.22*u,P['chest'][2]-.105*u,P['chest'][2]-.36*u); c.col(C(0x5a1814)); c.c*=(.45+.8*fbm(c.p*[1,.4,1],7))[:,None]; parts.append(('cape',c,1))
fur=[]
for i in range(150): a=rng.uniform(-2.35,2.35); q=np.array([np.sin(a)*.125,.02*np.cos(a)+rng.uniform(-.02,.03),-.10*np.cos(a)-.005])*u+[0,P['head'][1]-.07*u,P['chest'][2]]; d=np.array([np.sin(a)*.6,rng.uniform(-.5,.35),-np.cos(a)*.6]); fur.append(rigid(*spike(q-d*.01,q+d*.075*u,.013*u,4,k=3),'chest',C(0x2a2220)*rng.uniform(.5,1.5)))
parts.append(('fur',join(fur),1))
parts+=weapon(B,'k')
save('out/hk.glb',B,parts,MATS)
