"""Lay out the schools of one stream side by side.   python3 layout.py china   (or buddhism, india, islam, greek)

Reads measured.json (from measure.py), schools.py and index.html. Writes layouts/<stream>.json, which build.py puts into the map.
Takes a minute or a few for each stream. The same input always gives the same layout.

How it works: solve.cpp packs each school's names, pictures and label into its own band, keeping everyone at their date.
The bands are then stacked side by side, the stream's outline is smoothed, and solve.cpp settles everything once more inside
the finished bands. Wherever something still touches or pokes out, that band is widened, and it goes round again.
Every line of output that says "touch" or "outside" in the LAST round is something to look at.
"""
import json,re,subprocess,sys,os
import numpy as np
from schools import STREAMS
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
def pbox(p):
    f=p['f'];g=19 if 'k0' in p['k'] else round(28+(f-29)*.62,1);z=g/f
    return max(t['w'] for t in p['t'])*z,(len(p['t'])-1)*(p['t'][1]['y']-p['t'][0]['y'] if len(p['t'])>1 else 0)*z+.96*g,g,z
# each school on its own: names at their dates, pictures beside their person, a label near the top
def run(stm,BS):
    who=[n for b in BS for n in b[2]];allp=[p['n'] for p in M['p'] if p['s']==stm]
    assert sorted(who)==sorted(allp),f'schools.py and the map disagree about {stm}: {sorted(set(allp)^set(who))} {[w for w in who if who.count(w)>1]}'
    items=[];per=[]
    for bi,(lab,sch,N,end) in enumerate(BS):
        L=[];ix={}
        ys=[]
        for n in N:
            p=P[n];w,h,g,z=pbox(p);y=p['t'][0]['y'] if len(p['t'])==1 else (p['t'][0]['y']+p['t'][-1]['y'])/2
            yc=max(y-.26*g,h/2+7) if LATER else y-.26*g; ix[n]=len(L);ys.append(yc);L.append(dict(k=0 if 'k0' not in p['k'] else 1,n=n,w=w,h=h,yt=yc,f=g,z=z))
        for ic in M['ic']:
            if ic['s']!=stm: continue
            cx,cy=ic['b'][0]+ic['b'][2]/2,ic['b'][1]+ic['b'][3]/2
            own=[n for n in RI.get(ic['t'],[]) if n in P and P[n]['s']==stm] or {'way':['Nāgārjuna'],'wheel':['Buddha'],'crescent':['al-Kindī']}.get(ic['t'],[])
            if not own and ic['t']!='yinyang': continue
            near=min(own,key=lambda n:abs(P[n]['t'][0]['x']-cx)+abs(P[n]['t'][0]['y']-cy)) if own else None
            o=[near] if near in ix else []
            if ic['t']=='yinyang': o=['Laozi'] if 'Laozi' in ix else []
            if not o: continue
            z=1.05 if 'k0' in ic['k'] else ({'river':.55,'cave':.6,'ship':.72,'garden':.8,'butterfly':.8}.get(ic['t'],.85))
            L.append(dict(k=2,n=ic['t'],w=ic['bb'][2]*z,h=ic['bb'][3]*z,yt=L[ix[o[0]]]['yt'],own=ix[o[0]],z=z))
        lf=(35 if len(N)>=5 else 31) if sch else 21
        if lab in('Neo-Confucianism','New Confucianism','Aristotelianism','Socrates’ circle','Tiantai and Nichiren','Buddhist logic','Yogācāra','Andalusian falsafa','Ismaili philosophy','Kashmir Shaivism','Theistic Vedānta','Advaita Vedānta','Sāṃkhya and Yoga','Modern Jewish thought','Reform and freedom','Bhakti and Sikhism','Illuminationism','School of Isfahan'): lf=30
        t0=min(ys)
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
EX={}
# the shape of every band down the page, and of the whole stream
def bounds(stm,BS,per):
    st=8;Y=np.arange(0,4398+st,st);G=len(Y);nat=M['out'][stm]
    ny=np.array([e[0] for e in nat if e[1] is not None]);nl=np.interp(Y,ny,[e[1] for e in nat if e[1] is not None]);nr=np.interp(Y,ny,[e[2] for e in nat if e[1] is not None]);yend=ny.max()+8
    gs=lambda a,s:np.convolve(np.pad(a,60,'edge'),(lambda k:k/k.sum())(np.exp(-.5*(np.arange(-60,61)*st/s)**2)),'valid')
    l,r=[],[]
    for (lab,sch,N,end),L in zip(BS,per):
        a=min(q['y']-q['h']/2 for q in L);b=max(q['y']+q['h']/2 for q in L);sa,sb=end if isinstance(end,tuple) else(None,end);a0=0 if a<60 else a-62;a0=a0 if sa is None else sa;b0=sb or min(b+75,4398)
        if lab=='Confucianism':b0=1035
        if lab=='Platonism':b0=665
        if lab=='Church Fathers':b0=1010
        lo=np.full(G,-24.);hi=np.full(G,24.)
        for q in L:
            m=(Y>=q['y']-q['h']/2-34)&(Y<=q['y']+q['h']/2+34);lo[m]=np.minimum(lo[m],q['u']-q['w']/2-11);hi[m]=np.maximum(hi[m],q['u']+q['w']/2+11)
        e_=EX.get((stm,lab,N[0]));
        if e_ is not None: hi=hi+e_
        lo,hi=gs(lo,17),gs(hi,17)
        ss=lambda t:(lambda x:x*x*(3-2*x))(np.clip(t,0,1))
        tp=(ss((Y-a0)/62) if a0>0 else np.ones(G))*(ss((b0-Y)/62) if b0<4398 else np.ones(G));tp[(Y<a0)|(Y>b0)]=0
        l.append(lo*tp);r.append(hi*tp)
    w=[b-a for a,b in zip(l,r)];T=sum(w)
    y0=ny.min() if stm=='islam' else 0
    if LATER: mn=np.maximum(nr-nl,290*ss((Y-y0)/170))+4;mn[Y<y0]=0
    else: mn=np.maximum(nr-nl,300 if stm=='china' else 330*ss((yend-Y)/70))+6;mn[Y>yend]=0
    W_,S_=(17,72) if stm=='buddhism' else (12,48) if stm in('islam','india') else (9,34);env=np.array([T[max(0,i-W_):i+W_+1].max() for i in range(G)]);env=np.maximum(gs(env,S_),mn)
    if stm=='greek': env*=ss((yend-Y)/50)
    if stm in('buddhism','islam'): env=mn+(env-mn)*ss((Y-y0)/(110 if stm=='buddhism' else 64));env[Y<y0]=0
    need=np.maximum(T,1);k=env/need if stm in('buddhism','islam') else np.maximum(env/need,1);w=[q*k for q in w];T=sum(w)
    if stm=='china': base=np.zeros(G)
    else:
        c=(nl+nr)/2;base=np.clip(c-T/2,4,2836-T);pass
    X=[base]
    for q in w: X.append(X[-1]+q)
    LE=X[:-1];RE=X[1:]
    return st,Y,LE,RE,T,nl,nr,yend
VIO=[];ROUND=0
# everything at once, inside the finished bands
def phase2(BS,per,st,Y,LE,RE):
    F=[q for L in per for q in L];off=0;a=[]
    for bi,L in enumerate(per):
        for q in L:
            y=q['y'];le=np.interp(y,Y,LE[bi]);re_=np.interp(y,Y,RE[bi]);x=q.get('x')
            if x is None: x=(le+re_)/2+q['u']-q.get('uc',0)
            a.append(f"{q['k']} {q['w']} {q['h']} {q['yt']} {q['ylo']} {q['yhi']} {q.get('own',0)+off} {bi} {x} {y}")
        off+=len(L)
    inp=f"2 {len(F)} {len(BS)}\n"+'\n'.join(a)+f"\n{len(Y)} {st}\n"+'\n'.join(' '.join(f'{v:.1f}' for v in e) for b in range(len(BS)) for e in(LE[b],RE[b]))
    r=subprocess.run(['./solve','70',str(ROUND)],input=inp,capture_output=True,text=True);out=[tuple(map(float,l.split())) for l in r.stdout.split('\n') if l]
    for q,(x,y) in zip(F,out): q['x'],q['y']=x,y
    bad=0;again=0;VIO.clear()
    for i,p in enumerate(F):
        for q in F[:i]:
            ox=(p['w']+q['w'])/2-abs(p['x']-q['x']);oy=(p['h']+q['h'])/2-abs(p['y']-q['y'])
            if ox>1 and oy>1:
                for z in(p,q):
                    if z['k']==2 and z['z']>.45: z['z']*=.86;z['w']*=.86;z['h']*=.86;again+=1
                if LATER and p['k']!=2 and q['k']!=2 and p['b']==q['b']: VIO.append((p['b'],(p['y']+q['y'])/2,p['h']+q['h'],min(ox,36)))
                bad+=1;print('   touch',p['n'],q['n'],round(ox),round(oy))
        b=p['b'];o=max(np.interp(p['y']+f*p['h'],Y,LE[b])-p['x']+p['w']/2 for f in(-.5,0,.5));o2=max(p['x']+p['w']/2-np.interp(p['y']+f*p['h'],Y,RE[b]) for f in(-.5,0,.5))
        if max(o,o2)>(-3 if LATER and p['k']!=2 else 1):
            if p['k']==2 and max(o,o2)>4 and p['z']>.45: p['z']*=.86;p['w']*=.86;p['h']*=.86;again+=1
            else:
                VIO.append((b,p['y'],p['h'],max(o,0)+max(o2,0)+(2 if LATER else 0)));print('   outside',p['n'],round(o),round(o2))
    print(r.stderr.strip(),'touching',bad,'again',again);return again
if __name__=='__main__':
    res={}
    for stm,BS in((STM,STREAMS[STM]),):
        per=run(stm,BS)
        st,Y,LE,RE,T,nl,nr,yend=bounds(stm,BS,per)
        # centre of a band's own frame on the page
        for bi,L in enumerate(per):
            for q in L:
                m=[z for z in L if abs(z['y']-q['y'])<(z['h']+q['h'])/2+34]
                q['uc']=(max(z['u']+z['w']/2 for z in m)+min(z['u']-z['w']/2 for z in m))/2
        for r in range(15 if LATER else 9):
            ROUND=r;again=phase2(BS,per,st,Y,LE,RE)
            if not again and not VIO: break
            for b,y,h,v in VIO:
                key=(stm,BS[b][0],BS[b][2][0]);e=EX.setdefault(key,np.zeros(len(Y)));m=abs(Y-y)<h/2+36;e[m]+=min(v,40)*.8+3
            if VIO and r<(14 if LATER else 8):
                mid=[(a+b)/2 for a,b in zip(LE,RE)]
                st,Y,LE,RE,T,nl,nr,yend=bounds(stm,BS,per)
                for bi,L in enumerate(per):
                    for q in L: q['x']+=np.interp(q['y'],Y,(LE[bi]+RE[bi])/2)-np.interp(q['y'],Y,mid[bi])
        print(stm,'widest',round(T.max()),'at',Y[T.argmax()],[ (int(y),int(t)) for y,t in list(zip(Y,T))[::25]])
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
        res[stm]=dict(shade=[int(v) for v in bestc[1]],st=st,LE=[[round(float(v),1) for v in e] for e in LE],RE=[[round(float(v),1) for v in e] for e in RE],nl=[round(float(v),1) for v in nl],nr=[round(float(v),1) for v in nr],yend=float(yend),bands=[[b[0],b[1]] for b in BS],items=[{k:(round(v,2) if isinstance(v,float) else v) for k,v in q.items() if k in('k','n','w','h','x','y','f','z','b')} for L in per for q in L])
    json.dump(res[STM],open(f'layouts/{STM}.json','w'),ensure_ascii=False)
