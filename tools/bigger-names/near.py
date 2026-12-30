from prep import *
M=json.load(open('main.json'));Z=json.load(open('small.json'));I,_=main_items();S=small_items();A={t.n:t for t in I+S};pos={**M['pos'],**Z}
def gap(a,b,old=False):
    if old: x,y=a.bw,b.bw
    else:
        f=lambda t:(lambda r,p:(p[0]+r[0],p[1]+r[1],p[0]+r[2],p[1]+r[3]))(bb(t.r),pos[t.n]);x,y=f(a),f(b)
    return math.hypot(max(x[0]-y[2],y[0]-x[2],0),max(x[1]-y[3],y[1]-x[3],0))
o=[]
for t in I+S:
    if t.kind!=2: continue
    k=t.n[1:-1];c=[A[n] for n in RI.get(k,[]) if n in A]+([A['['+LB[k]+']']] if k in LB else [])
    if not c: o.append((-1,t.n,'?'));continue
    g0,b0=min(((gap(t,b,True),b.n) for b in c));g1,b1=min(((gap(t,b),b.n) for b in c));o.append((round(g1-g0),t.n,b0,round(g0),b1,round(g1),t.small))
o.sort(key=lambda r:-r[0]);print(len(o));[print(r) for r in o if r[0]>18]
print('no owner',[r for r in o if r[2]=='?'])
