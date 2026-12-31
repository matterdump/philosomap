"""Lay out the schools of one stream side by side.   python3 layout.py china   (or buddhism, india, islam, greek)

Reads measured.json (from measure.py), schools.py and index.html. Writes layouts/<stream>.json, which build.py puts into the map.
Takes a minute or a few for each stream. The same input always gives the same layout.

How it works: solve.cpp packs each school's names, pictures and label into a block of its own, keeping everyone at their date.
solve() then draws every line between the schools at once: as smooth as it can be with everybody inside, and with the whole
stream spreading over its neighbours no more than it has to. The settings are above "if __name__". Needs cvxpy (pip install cvxpy).
"""
import json,re,subprocess,sys,os
import numpy as np
from schools import STREAMS,PICS,guests
os.chdir(os.path.dirname(os.path.abspath(__file__)))
STM=sys.argv[1]
# China and Greece were laid out first. Everything after them uses later, stricter settings. They're kept apart so the first two don't move
LATER=STM not in('china','greek')
M=json.load(open('measured.json'));P={p['n']:p for p in M['p']}
if not os.path.exists('solve') or os.path.getmtime('solve')<os.path.getmtime('solve.cpp'): subprocess.run(['g++','-O2','-o','solve','solve.cpp'],check=True)
s=open('../../index.html',encoding='utf8').read()
i=s.index('NM=[',s.index('const E=[['))+3;NM,_=json.JSONDecoder().raw_decode(s[i:])
# whose picture is it?
RI={}
i=s.index('const RI={');line=s[i:s.index('\n',i)]
for m in re.finditer(r'"?(\w+)"?:\[([^\]]*)\]\.map\(n=>NM\.indexOf\(n\)\)|"?(\w+)"?:\[([\d,]+)\]',line):
    if m[1]: RI[m[1]]=json.loads('['+m[2]+']')
    else: RI[m[3]]=[NM[int(x)] for x in m[4].split(',')]
def pbox(p,guest=False):
    # a guest is a little smaller than the people who live here, and has a patch of colour behind the name, so it needs a margin
    f=p['f'];g=19 if 'k0' in p['k'] else round(24+(f-29)*.3,1) if guest else round(28+(f-29)*.62,1);z=g/f
    return max(t['w'] for t in p['t'])*z+(PATCH[0] if guest else 0),(PATCH[1] if guest else 0)+(len(p['t'])-1)*(p['t'][1]['y']-p['t'][0]['y'] if len(p['t'])>1 else 0)*z+.96*g,g,z
# each school on its own: names at their dates, pictures beside their person, a label near the top
def run(stm,BS):
    who=[n for b in BS for n in b[2]];allp=[p['n'] for p in M['p'] if p['s']==stm]
    assert sorted(who)==sorted(allp),f'schools.py and the map disagree about {stm}: {sorted(set(allp)^set(who))} {[w for w in who if who.count(w)>1]}'
    items=[];per=[];GG=guests(stm)
    for bi,(lab,sch,N,end) in enumerate(BS):
        L=[];ix={}
        ys=[]
        for n in N+GG[bi]:
            away=n in GG[bi];p=P[n];w,h,g,z=pbox(p,away);y=p['t'][0]['y'] if len(p['t'])==1 else (p['t'][0]['y']+p['t'][-1]['y'])/2
            yc=max(y-.26*g,h/2+7) if LATER or away else y-.26*g; ix[n]=len(L);ys.append(yc);L.append(dict(k=0 if 'k0' not in p['k'] else 1,n=n,w=w,h=h,yt=yc,f=g,z=z,**({'away':1} if away else {})))
        for ic in M['ic']:
            if ic['s']!=stm or ic['t'] in [q[0] for q in PICS.get(stm,[])]: continue
            cx,cy=ic['b'][0]+ic['b'][2]/2,ic['b'][1]+ic['b'][3]/2
            own=[n for n in RI.get(ic['t'],[]) if n in P and P[n]['s']==stm] or {'way':['Nāgārjuna'],'wheel':['Buddha'],'crescent':['al-Kindī']}.get(ic['t'],[])
            if not own and ic['t']!='yinyang': continue
            near=min(own,key=lambda n:abs(P[n]['t'][0]['x']-cx)+abs(P[n]['t'][0]['y']-cy)) if own else None
            o=[near] if near in ix else []
            if ic['t']=='yinyang': o=['Laozi'] if 'Laozi' in ix else []
            if not o: continue
            z=1.05 if 'k0' in ic['k'] else ({'river':.55,'cave':.6,'ship':.72,'garden':.8,'butterfly':.8}.get(ic['t'],.85))
            L.append(dict(k=2,n=ic['t'],w=ic['bb'][2]*z,h=ic['bb'][3]*z,yt=L[ix[o[0]]]['yt'],own=ix[o[0]],z=z))
        for n,school,who in PICS.get(stm,[]):
            if school!=lab: continue
            ic=next(q for q in M['ic'] if q['t']==n);z=1 if ic['k']=='sch' else 1.05 if 'k0' in ic['k'] else .7
            L.append(dict(k=2,n=n,w=ic['bb'][2]*z,h=ic['bb'][3]*z+(14 if n=='city' else 0),yt=L[ix[who]]['yt'],own=ix[who],z=z)) # the city has its name under it
        lf=(31 if len(N)>=5 else 28) if sch else 21
        if lab in('Neo-Confucianism','New Confucianism','Aristotelianism','Socrates’ circle','Tiantai and Nichiren','Buddhist logic','Yogācāra','Andalusian falsafa','Ismaili philosophy','Kashmir Shaivism','Theistic Vedānta','Advaita Vedānta','Sāṃkhya and Yoga','Modern Jewish thought','Reform and freedom','Bhakti and Sikhism','Illuminationism','School of Isfahan'): lf=26
        # the school's name goes where its own people are, if it has any
        ys=ys[:len(N)] or ys;t0=min(ys)
        L.append(dict(k=3,n=lab,w=M['lab'][lab]*lf+8,h=lf*1.02,yt=t0,f=lf))
        lo,hi=min(ys),max(ys)
        a=[f"1 {len(L)} 1"]
        for q in L:
            if q['k']==3: ylo,yhi=max(22,lo-70),max(lo+60,min(hi+40,lo+420))
            elif q['k']==2: ylo,yhi=q['yt']-170,q['yt']+170
            else: ylo,yhi=q['yt']-14,q['yt']+14
            q['ylo'],q['yhi']=ylo,yhi
            a.append(f"{q['k']} {q['w']} {q['h']} {q['yt']} {ylo} {yhi} {q.get('own',0)} 0 0 {q['yt'] if q['k']<3 else ylo}")
        r=subprocess.run(['./solve',str(max(58,.5*max(q['w'] for q in L if q['k']<2)+4))],input='\n'.join(a),capture_output=True,text=True);out=[tuple(map(float,l.split())) for l in r.stdout.split('\n') if l]
        for q,(u,y) in zip(L,out): q['u'],q['y'],q['b']=u,y,bi
        print(lab,r.stderr.strip(),'width',round(max(q['u']+q['w']/2 for q in L)-min(q['u']-q['w']/2 for q in L)),'y',round(lo),round(hi));per.append(L)
    return per
# the shape of every band down the page, and of the whole stream, worked out in one go
def solve(stm,BS,per):
    """Smooth bands with everybody inside.

    The unknowns are the lines between the bands (one point every ST units down the page) and where each name sits sideways.
    Names keep their height. The rules: a name stays between its band's two lines, names in a band don't touch, a band has no
    width before it starts and after it ends, and the open stream is never narrower than the stream on the map. Within those
    rules the lines bend as little as they can, and the outside edge follows the stream's own shape, only wider.
    """
    import cvxpy as cp
    ST=8;Y=np.arange(0,4398+ST,ST);G=len(Y);nat=[e for e in M['out'][stm] if e[1] is not None]
    ny=np.array([e[0] for e in nat]);nl=np.interp(Y,ny,[e[1] for e in nat]);nr=np.interp(Y,ny,[e[2] for e in nat]);foot=ny.max()>4380
    y0=0 if ny.min()<30 else ny.min();yend=4398 if foot else ny.max()+8
    B=len(BS);spans=[];yn=y0
    # a guest can be older than everyone at home, like Philo in Jewish philosophy. Then the stream starts with them
    if y0: y0=min(y0,max(8,min(q['y']-q['h']/2 for L in per for q in L)-EASE+START))
    for (lab,sch,N,end),L in zip(BS,per):
        a=min(q['y']-q['h']/2 for q in L);b=max(q['y']+q['h']/2 for q in L);sa,sb=end if isinstance(end,tuple) else(None,end)
        # a band opens well before its first name and closes well after its last, so that it swells rather than bursts
        a0=0 if a<EASE else a-EASE;b0=min(b+EASE,yend)
        if sa is not None: a0=min(sa,a-20)
        if sb is not None: b0=max(sb,b+20)+(9 if sb>=4390 else 0)
        if lab=='Confucianism': b0=max(1035,b+30)
        if lab=='Church Fathers': b0=max(1090,b+30)
        spans.append((max(a0,y0-START if y0 else 0),b0))
    top=min(a for a,b in spans);on=[i for i in range(G) if top-ST<Y[i]<=yend+ST/2];n=len(on);ys=Y[on];NL=nl[on];NR=nr[on]
    # before the stream begins on the map there is no shape to follow, so it starts from a point
    X=[cp.Variable(n) for _ in range(B+1)];F=[q for L in per for q in L];x=cp.Variable(len(F));C=[];O=[]
    act=np.array([[a-.1<=y<=b+.1 for y in ys] for a,b in spans]);D=np.diff(np.eye(n),2,axis=0)
    import scipy.sparse as sp
    D=sp.diags([1.,-2.,1.],[0,1,2],shape=(n-2,n)).tocsr();D1=sp.diags([-1.,1.],[0,1],shape=(n-1,n)).tocsr()
    # nobody covers a row: the nearest band stretches over it
    for i in range(n):
        if not act[:,i].any():
            j=min(range(B),key=lambda b:min(abs(ys[i]-spans[b][0]),abs(ys[i]-spans[b][1])));act[j,i]=True
    for b in range(B):
        w=X[b+1]-X[b];A=act[b];off=np.where(~A)[0];onn=np.where(A)[0]
        if len(off): C.append(w[off]==0)
        a0,b0=spans[b];sw=lambda t:np.clip(t,0,1)
        lo=TAIL*np.ones(n)*np.minimum(sw((ys-a0)/90) if a0>0 else 1,sw((b0-ys)/90) if b0<yend-1 else 1)
        C.append(w[onn]>=lo[onn])
    # sideways room for names
    k=0;pos={}
    for bi,L in enumerate(per):
        for q in L:
            P=5 if q['k']==2 else 9;m=np.where((ys>=q['y']-q['h']/2-7)&(ys<=q['y']+q['h']/2+7))[0]
            C.append(X[bi][m]+P+q['w']/2<=x[k]);C.append(x[k]+q['w']/2+P<=X[bi+1][m]);m0=np.argmin(abs(ys-q['y']));O.append(.0006*cp.square(x[k]-(X[bi][m0]+X[bi+1][m0])/2));pos[id(q)]=k;k+=1
        S=sorted(L,key=lambda q:q['u'])
        for i,p in enumerate(S):
            for q in S[i+1:]:
                gx=max(0,(p['w']+q['w'])/2-abs(p['u']-q['u']));gy=max(0,(p['h']+q['h'])/2-abs(p['y']-q['y']))
                if (p['h']+q['h'])/2+2.5>abs(p['y']-q['y']): C.append(x[pos[id(q)]]-x[pos[id(p)]]>=min((p['w']+q['w'])/2+8,max(q['u']-p['u'],(p['w']+q['w'])/2+1.5)))
    natural=np.where((ys>=yn)&(ys<=ny.max()))[0]
    if stm=='china': C.append(X[0]==0)
    else: C+= [X[0]>=0]
    C+=[X[B]<=2840]
    C+=[X[0][natural]<=NL[natural]+.5,X[B][natural]>=NR[natural]-.5]
    dl=X[0]-NL;dr=X[B]-NR
    if y0: C+=[X[0][0]==X[B][0]]
    if not foot: C+=[X[0][n-1]>=NL[n-1]-60,X[B][n-1]<=NR[n-1]+60]
    # the outside: follow the stream's own shape, and spread wider only slowly
    K=12
    for d in(dl,dr): O+=[OUT*K*cp.sum_squares(D@d),BACK*ST*cp.sum_squares(d),.05*cp.sum_squares(D1@d)]
    O.append(WIDE*ST*cp.sum(X[B]-X[0]))
    for b in range(1,B): O+=[INN*K*cp.sum_squares(D@X[b]),.006*cp.sum_squares(D1@X[b])]
    for b in range(B): O.append(.000012*ST*cp.sum_squares(X[b+1]-X[b]))
    p=cp.Problem(cp.Minimize(cp.sum(O)),C);p.solve(solver=cp.CLARABEL);print(stm,p.status,round(p.value,1))
    assert p.status in('optimal','optimal_inaccurate'),p.status
    V=np.zeros((B+1,G))
    for b in range(B+1):
        V[b][on]=X[b].value;V[b][:on[0]]=X[b].value[0];V[b][on[-1]+1:]=X[b].value[-1]
    for q in F: q['x']=float(x.value[pos[id(q)]])
    # beyond both ends the stream has no width
    for i in range(G):
        if i<on[0] or i>on[-1]: V[:,i]=V[0,i]
    if y0: V[:,on[0]]=V[:,on[0]].mean()
    if not foot:
        for t in range(6):
            i=on[-1]-t;m=(V[0,i]+V[-1,i])/2;V[:,i]=m+(V[:,i]-m)*(1-(1-t/6)**2.2)
    for b in range(B): V[b+1]=np.maximum(V[b+1],V[b])
    return ST,Y,V[:-1],V[1:],V[-1]-V[0],nl,nr,yend
# how far a band runs before its first name and after its last; how thin a living school with no names may get; how stiff the outside and inside lines are;
# how hard the stream is held to a narrow width, and to its shape on the map
EASE,TAIL,START,OUT,INN,WIDE,BACK=140,26,70,8,5,.08,.00012
# room around a guest's name, sideways and up and down
PATCH=(16,5)
if __name__=='__main__':
    res={}
    for stm,BS in((STM,STREAMS[STM]),):
        per=run(stm,BS)
        for bi,L in enumerate(per):
            for q in L: q['b']=bi
        st,Y,LE,RE,T,nl,nr,yend=solve(stm,BS,per)
        print(stm,'widest',round(T.max()),'at',Y[T.argmax()],'wider than the map by up to',round(max(T-np.where((Y>=0),nr-nl,0))))
        # neighbours never share a shade
        nB=len(BS);adj=np.zeros((nB,nB))
        for i in range(len(Y)):
            act=[b for b in range(nB) if RE[b][i]-LE[b][i]>2]
            for a_,b_ in zip(act,act[1:]): adj[a_,b_]+=1;adj[b_,a_]+=1
            for a_,b_ in zip(act,act[2:]): adj[a_,b_]+=.05;adj[b_,a_]+=.05
        rng=np.random.default_rng(3);bestc=None
        D=np.array([[0,3,2,1.2,6],[3,0,2.5,2.5,5],[2,2.5,0,4,2],[1.2,2.5,4,0,1.5],[6,5,2,1.5,0]]);D=np.where(np.eye(5)>0,60,D)
        for t in range(300):
            c=rng.integers(0,5,nB)
            for _ in range(60):
                i=rng.integers(nB);c[i]=min(range(5),key=lambda z:sum(adj[i,j]*D[z,c[j]] for j in range(nB) if j!=i)+.5*sum(c==z))
            v=sum(adj[i,j]*D[c[i],c[j]] for i in range(nB) for j in range(i))
            if bestc is None or v<bestc[0]: bestc=(v,c.copy())
        res[stm]=dict(shade=[int(v) for v in bestc[1]],st=st,LE=[[round(float(v),1) for v in e] for e in LE],RE=[[round(float(v),1) for v in e] for e in RE],nl=[round(float(v),1) for v in nl],nr=[round(float(v),1) for v in nr],yend=float(yend),bands=[[b[0],b[1]] for b in BS],items=[{k:(round(v,2) if isinstance(v,float) else v) for k,v in q.items() if k in('k','n','w','h','x','y','f','z','b','away')} for L in per for q in L])
    json.dump(res[STM],open(f'layouts/{STM}.json','w'),ensure_ascii=False)
