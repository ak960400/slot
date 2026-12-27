import math
def rd(f,n):
    d={}
    for l in open(f):
        p=l.split()
        if len(p)>=n and p[0] in 'kmr' and p[1].isdigit(): d.setdefault(int(p[1]),[]).append([float(x) for x in p[2:5]])
    return {D:[math.exp(sum(math.log(v[i]) for v in V)/len(V)) for i in range(3)] for D,V in d.items()}
O=rd('/home/claude/c_old.txt',7);N0={}
for l in open('/home/claude/c_new.txt'):
    p=l.split()
    if p and p[0] in 'kmr' and p[1].isdigit(): N0.setdefault(int(p[1]),[]).append([float(p[2]),float(p[3]),float(p[4])])
N={D:[math.exp(sum(math.log(v[i]) for v in V)/len(V)) for i in range(3)] for D,V in N0.items()}
Ds=[d for d in sorted(O) if d<=80]
def interp(x,X,Y):
    x=math.log(x);X=[math.log(a) for a in X];Y=[math.log(a) for a in Y]
    for i in range(len(X)-1):
        if x<=X[i+1] or i==len(X)-2: return math.exp(Y[i]+(Y[i+1]-Y[i])*(x-X[i])/(X[i+1]-X[i]))
op=[O[d][0] for d in Ds];np_=[N[d][0] for d in Ds]
g=(1e8/1600)**(1/90)
def oldreq(d):
    P=[(1,90),(2,200),(3,400),(5,700),(10,1600)]
    if d>=10:return 1600*g**(d-10)
    for (a,x),(b,y) in zip(P,P[1:]):
        if a<=d<=b:return x*(y/x)**((d-a)/(b-a))
for D in [1,2,3,4,5,8,10,15,20,25,30,35,40,45,50,55,60,65]:
    R=oldreq(D);print(D,round(R),'->',round(interp(R,op,np_)),'  dps x%.2f ehp x%.2f'%(interp(R,op,[N[d][1]/O[d][1] for d in Ds]),interp(R,op,[N[d][2]/O[d][2] for d in Ds])))
dR=lambda R:R**.92 if R<=16 else 16**.92*(R/16)**1.04
print('knots new pw -> H, D')
for d in Ds:
    e=O[d][0]/100;print([round(N[d][0]),round(e**1.08*N[d][1]/O[d][1],3),round(dR(e)*N[d][2]/O[d][2],3)],'  per', round(N[d][0]/100/(e**1.08*N[d][1]/O[d][1]),2))
