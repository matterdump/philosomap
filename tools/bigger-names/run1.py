import sys;sys.path.insert(0,'.');from prep import *
from concurrent.futures import ThreadPoolExecutor
def report(I,pos,lines,small=False):
    A=[(t,*pos[i]) for i,t in enumerate(I)];ov=[];out=[]
    R=[[ (x+r[0],y+r[1],x+r[2],y+r[3]) for r in t.r] for t,x,y in A];B=[bb(r) for r in R]
    for i in range(len(A)):
        for j in range(i):
            if A[i][0].kind==4 and A[j][0].kind==4: continue
            a,b=B[i],B[j]
            if a[0]>=b[2] or b[0]>=a[2] or a[1]>=b[3] or b[1]>=a[3]: continue
            d=max(min(min(u[2],v[2])-max(u[0],v[0]),min(u[3],v[3])-max(u[1],v[1])) for u in R[i] for v in R[j])
            if d>.7: ov.append((round(float(d),1),A[i][0].n,A[j][0].n))
    for k,(t,x,y) in enumerate(A):
        if t.kind==4 or not t.s: continue
        rows=g['st'][t.s];y0=rows[0][0];w=0
        for r in R[k]:
            for yy in(r[1],(r[1]+r[3])/2,r[3]):
                q=round((yy-y0)/6)
                if 0<=q<len(rows): w=max(w,rows[q][1]-r[0],r[2]-rows[q][2])
        if w>.5: out.append((round(w),t.n))
        fl=flags(t)
        for f,nm in((0,'enlightenment'),(1,'dark'),(2,'mountains')):
            if fl[f] and t.kind in(0,1,2,3):
                v=min(sd(f,xx,yy)*fl[f] for r in R[k] for xx in(r[0],(r[0]+r[2])/2,r[2]) for yy in(r[1],r[3]))
                if v<-8: out.append((round(-v),t.n,nm))
    ix={t.n:i for i,t in enumerate(I)};cr=[]
    for n,off,x,y in lines:
        if n: i=ix[n];ly=pos[i][1]+y;lx=pos[i][0]+bb(I[i].r)[2]+off
        else: ly=y;lx=x
        for k,(t,xx,yy) in enumerate(A):
            if t.kind in(0,3) and t.n!=n:
                for r in R[k]:
                    if r[2]>lx and r[1]+1<ly<r[3]-1: cr.append((t.n,n or round(y)))
    return sorted(ov,reverse=True),sorted(out,reverse=True),cr
def solve(tag,I,sp,lines,seed,it,start=None,T=7):
    p=f'/tmp/s2_{tag}';write(p,I,sp,lines,start);r=subprocess.run(['./solve2',p,str(seed),str(it),str(T)],capture_output=True,text=True)
    return [tuple(map(float,l.split())) for l in r.stdout.split('\n') if l],float(r.stderr)
SEED=int(sys.argv[2]) if len(sys.argv)>2 and sys.argv[2].isdigit() else 0
def best(tag,I,sp,L,it,start=None,T=7,n=2):
    with ThreadPoolExecutor(2) as e: res=list(e.map(lambda s:solve(f'{tag}{s}',I,sp,L,s,it,start,T),range(1+SEED,n+1+SEED)))
    print(tag,'energy',[round(r[1]) for r in res]);return min(res,key=lambda r:r[1])[0]
def show(I,pos,L):
    ov,out,cr=report(I,pos,L);ov=[o for o in ov if not({o[1],o[2]}&{'Schlick','Carnap','Gödel','Neurath'} and '#circle' in o)];print('  touching',len(ov),ov[:30]);print('  outside',len(out),out[:24]);print('  on a line',cr)
