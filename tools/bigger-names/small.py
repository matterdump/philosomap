import sys;sys.path.insert(0,'.');from build import *
SRC=sys.argv[2] if len(sys.argv)>2 else 'before.html';OUT=sys.argv[3] if len(sys.argv)>3 else 'index.html'
M=json.load(open('main.json'));I,_=main_items();F=fixtures();J=I+F;pos=[M['pos'][t.n] for t in J];AR=M['arrows']
if len(sys.argv)>4: AR=arrows(J,pos);M['arrows']=AR;json.dump(M,open('main.json','w'),ensure_ascii=False)
S=small_items()
if float(sys.argv[1]):
    for t,p in zip(J,pos):
        t.home=(t.x0,t.y0);t.mv=False
    A=arrow_boxes(AR);K=J+A+S;names={t.n for t in J};
    st={t.n:tuple(p) for t,p in zip(J,pos)}
    # a small name starts beside whatever it used to sit beside, moved along with it
    for t in S:
        near=min((m for m in I if m.s==t.s and m.kind in(0,1)),key=lambda m:math.hypot(m.x0-t.x0,(m.y0-t.y0)*1.5));q=st[near.n];st[t.n]=(t.x0+(q[0]-near.x0)*.8,t.y0+(q[1]-near.y0)*.5)
    L=lines_main();p2=best('s',K,springs(K,small=True,w=.006),L,float(sys.argv[1]),st,T=6)
    st={t.n:p for t,p in zip(K,p2)};p2=best('s2',K,springs(K,small=True,w=.004),L,float(sys.argv[1])*.7,st,T=2.5)
    n=len(J)+len(A);show(K,p2,L);json.dump({t.n:p for t,p in zip(S,p2[n:])},open('small.json','w'),ensure_ascii=False)
Z=json.load(open('small.json'))
# whatever still touches moves to the nearest free spot beside the person it belongs to
K=J+S;PP=[tuple(p) for p in pos]+[tuple(Z[t.n]) for t in S];AB=arrow_boxes(AR);K+=AB;PP+=[(0,0)]*len(AB);L=lines_main();ixk={t.n:i for i,t in enumerate(K)}
def rects(i,x=None,y=None,f=1): a=PP[i] if x is None else (x,y);return [(a[0]+r[0]*f,a[1]+r[1]*f,a[0]+r[2]*f,a[1]+r[3]*f) for r in K[i].r]
RR=[(r,i) for i in range(len(K)) for r in rects(i)]
def arr(skip): 
    q=[(r,i) for r,i in RR if i!=skip];return np.array([r for r,_ in q])
def free(rs,A,gx,gy):
    for r in rs:
        if ((r[0]-gx<A[:,2])&(r[2]+gx>A[:,0])&(r[1]-gy<A[:,3])&(r[3]+gy>A[:,1])).any(): return False
    return True
def ok(t,rs,x,y):
    rows=g['st'][t.s];y0=rows[0][0]
    for r in rs:
        for yy in(r[1],(r[1]+r[3])/2,r[3]):
            q=round((yy-y0)/6)
            if not(0<=q<len(rows)) or rows[q][1]+2>r[0] or rows[q][2]-2<r[2] or yy>4302 or yy<4: return False
        if any(sd(2,xx,yy)>-3 for xx in(r[0],r[2]) for yy in(r[1],r[3])): return False
    fl=flags(t)
    if (t.y0<402)!=(y<402): return False
    return all(not fl[f] or sd(f,x,y)*fl[f]>0 for f in(0,1))
LL=[(PP[ixk[n]][0]+bb(K[ixk[n]].r)[2]+off,PP[ixk[n]][1]+yy) if n else (xx,yy) for n,off,xx,yy in L]
moved=[]
for t in S:
    i=ixk[t.n];A=arr(i);rs=rects(i);cross=t.kind==3 and any(r[2]>lx and r[1]<ly<r[3] for r in rs for lx,ly in LL)
    if free(rs,A,-.5,-.5) and ok(t,rs,*PP[i]) and not cross and t.n not in('(billiards)','(horse)','(thinkingstone)','(monster)','(crocs)','(fish)','(ox)','(mastery)','(waiter)','(poison)'): continue
    boss=[ixk[n] for n in RI.get(t.n[1:-1],[]) if n in ixk] if t.kind==2 else []
    bx,by=PP[boss[0]] if boss else PP[i];bb_=bb(K[boss[0]].r) if boss else (0,0,0,0);best_=None
    for f,gx,gy,pen in(((1,4,3,0),(1,2,1.5,12),(.88,2.5,2,24),(.8,1.5,1,40),(.68,1.2,1,60)) if t.kind==2 else ((1,4,2.5,0),(1,2,1,15))):
        for dx in range(-330,331,5):
            for dy in range(-130,131,4):
                x,y=bx+dx,by+dy;q=rects(i,x,y,f);e=bb(q);gapx=max(e[0]-bx-bb_[2],bx+bb_[0]-e[2],0);gapy=max(e[1]-by-bb_[3],by+bb_[1]-e[3],0);c=math.hypot(gapx,gapy*1.4)+abs(y-t.y0)*.15+pen
                if best_ is not None and c>=best_[0]: continue
                c+=sum(12 for lx,ly in LL if e[2]>lx and e[1]<ly<e[3])*(1 if t.kind==2 else 50)
                if (best_ is None or c<best_[0]) and ok(t,q,x,y) and free(q,A,gx,gy): best_=(c,x,y,f)
    if best_:
        _,x,y,f=best_;PP[i]=(x,y);Z[t.n]=[x,y]
        if f<1: t.f*=f;t.r=[[v*f for v in r] for r in t.r]
        RR=[(r,k) for r,k in RR if k!=i]+[(r,i) for r in rects(i)];moved.append((t.n,round(best_[0]),f))
    else: moved.append((t.n,'STUCK'))
print('moved by hand rule:',moved);show(K,PP,L)
build(SRC,OUT,J,pos,AR,[(t,*Z[t.n]) for t in S]);print('built',OUT)
