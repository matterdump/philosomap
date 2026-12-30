import sys,os;sys.path.insert(0,'.')
import prep,run1
from prep import *
from run1 import solve,ThreadPoolExecutor
F_=1.7;Y0=4310;E_new=1324;H1_=4398+E_new;BOT=1300
G=json.load(open('geo-late.json'));Yl=lambda y:(y-Y0)*F_
G['st']={k:[[round((r[0]-Y0)*F_,2),r[1],r[2]] for r in v] for k,v in G['st'].items()}
# rows every 6 units again
st={}
for k,v in G['st'].items():
    ys=np.arange(0,932*F_,6);st[k]=[[float(y),float(np.interp(y,[r[0] for r in v],[r[1] for r in v])),float(np.interp(y,[r[0] for r in v],[r[2] for r in v]))] for y in ys]
G['st']=st
prep.g=G;prep.KS=list(st);prep.P={x['n']:x for x in G['p']};prep.FL=[np.full((prep.FH,prep.FW),-999.) for _ in range(3)];run1.g=G
os.environ['LATE']=str(BOT)
def late_items(k0):
    I=[]
    for x in G['p']:
        if (x['k']==0)!=k0: continue
        b=bb(x['r']);t=T();t.n=x['n'];t.kind=3 if k0 else 0;t.s=x['s'];t.ox,t.oy=(b[0]+b[2])/2,(b[1]+b[3])/2;t.x0,t.y0=t.ox,Yl(t.oy);t.src=x;t.bw=(b[0],Yl(b[1]),b[2],Yl(b[3]));t.size=10.5 if k0 else 29;t.r,t.lh=text_item(x,t.size);t.mv=True
        W=min(r[2]-r[1] for r in st[t.s])-14;w=t.r[0][2]-t.r[0][0]
        if w>W:
            ws=x['n'].split() if x['tx'][0]==x['n'] else x['tx'][0].split()
            if len(ws)>1:
                k=min(range(1,len(ws)),key=lambda i:max(len(' '.join(ws[:i])),len(' '.join(ws[i:]))));t.wrap=[' '.join(ws[:k]),' '.join(ws[k:])];t.r,t.lh=text_item(x,t.size,t.wrap);w=max(r[2] for r in t.r)-min(r[0] for r in t.r)
            if w>W: t.size=max(x['fs'],t.size*W/w);t.r,t.lh=text_item(x,t.size,t.wrap);print('  fitted',t.n,round(t.size,1),t.wrap)
        I.append(t)
    # names from the same year would all sit in one straight row, so nudge each a few months up or down
    rows={}
    for t in I: rows.setdefault((t.s,round(t.oy/3)),[]).append(t)
    for (sn,_),R in rows.items():
        R.sort(key=lambda t:t.ox);top=min(t.y0 for t in R)<34;pat=[0,19,6,25,12,2,21] if top else [-9,8,-2,12,-12,4,10];k=sum(map(ord,sn+str(round(R[0].oy))))
        amp=(1 if not k0 else .55)
        for i,t in enumerate(R): t.y0+=(pat[(i+k)%7] if len(R)>1 or not top else 0)*amp
    if not k0:
        for x in G['ic']:
            t=ic_item(x,ICL.get(x['n'],1.45));t.ox,t.oy=t.x0,t.y0;b=t.bw;t.bw=(b[0],Yl(b[1]),b[2],Yl(b[3]));t.y0=Yl(t.y0);t.small=False;I.append(t)
    return I
ICL={'suitcase':1.3}
def best(tag,I,sp,it,start=None,T=7):
    with ThreadPoolExecutor(2) as e: res=list(e.map(lambda s:solve(f'{tag}{s}',I,sp,[],s,it,start,T),(1,2)))
    print(tag,[round(r[1]) for r in res]);return min(res,key=lambda r:r[1])[0]
def check(I,pos):
    R=[[(x+r[0],y+r[1],x+r[2],y+r[3]) for r in t.r] for t,(x,y) in zip(I,pos)];o=[]
    for i in range(len(I)):
        for j in range(i):
            d=max(min(min(u[2],v[2])-max(u[0],v[0]),min(u[3],v[3])-max(u[1],v[1])) for u in R[i] for v in R[j])
            if d>.5: o.append((round(float(d),1),I[i].n,I[j].n))
    e=[]
    for t,r in zip(I,R):
        for q in r:
            for yy in(q[1],q[3]):
                w=st[t.s][min(len(st[t.s])-1,max(0,round(yy/6)))];d=max(w[1]-q[0],q[2]-w[2],8-q[1],q[3]-BOT)
                if d>.5: e.append((round(d,1),t.n))
    print('  touching',sorted(o,reverse=True)[:20],'\n  outside',sorted(set(e),reverse=True)[:12]);return o
if __name__=='__main__':
    it=float(sys.argv[1]);A=late_items(False);pos=best('L',A,springs(A,near=230),it);check(A,pos)
    for t in A: t.mv=False
    B=late_items(True);K=A+B;s0={t.n:p for t,p in zip(A,pos)}
    for t in B:
        c=[a for a in A if a.s==t.s]
        if c: n=min(c,key=lambda a:math.hypot(a.x0-t.x0,a.y0-t.y0));q=s0[n.n];s0[t.n]=(t.x0+(q[0]-n.x0)*.7,t.y0+(q[1]-n.y0)*.7)
    p2=best('M',K,springs(K,small=True,w=.006),it*.8,s0,T=6);check(K,p2)
    json.dump({('k0:' if t.kind==3 else '')+t.n:[t.x0-t.x0+p[0],p[1]] for t,p in zip(K,p2)},open('late.json','w'),ensure_ascii=False)
    d=sorted(abs(p[1]-Yl(t.oy))/ (237.4*F_/10) for t,p in zip(A,pos) if t.kind==0);print('moved, years: median %.1f, 90%% %.1f, most %.1f'%(d[len(d)//2],d[int(len(d)*.9)],d[-1]))
