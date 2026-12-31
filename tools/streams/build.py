"""Put the opened streams into the map.   python3 build.py ../../index.html ../../index.html   (or any two files)

Takes schools.py's names and shades from layouts/*.json, the code from streams.js and the look from streams.css.
It can be run again and again: whatever an earlier run put in is replaced. It stops rather than guess if the page has changed under it.
"""
import json,os,sys,re
H=os.path.dirname(os.path.abspath(__file__));src,dst=sys.argv[1:3]
sys.path.insert(0,H);from schools import STREAMS,LABELS,OPEN_ONLY,PICS,guests;from periods import S as ERAS,IN as WITHIN
s=open(src,encoding='utf8',newline='').read();BB={q['t']:q['bb'] for q in json.load(open(H+'/measured.json'))['ic']}
D={}
for k,BS in STREAMS.items():
    v=json.load(open(f'{H}/layouts/{k}.json'));LE,RE=v['LE'],v['RE'];N=len(LE[0])
    assert [b[0] for b in v['bands']]==[b[0] for b in BS] and sorted(q['n'] for q in v['items'] if q['k']<2 and not q.get('away'))==sorted(n for b in BS for n in b[2])\
      and sorted((q['b'],q['n']) for q in v['items'] if q.get('away'))==sorted((i,n) for i,g in enumerate(guests(k)) for n in g),f'schools.py has changed since {k} was laid out: run layout.py {k}'
    # a stream that runs to the foot of the map is cut straight across, not to a point
    if v['yend']>4380:
        g=max(i for i in range(N) if RE[-1][i]-LE[0][i]>60)
        for A in LE+RE:
            for i in range(g+1,N): A[i]=A[g]
    n=int(v['yend']//16)+2;f=lambda A:[round(A[i],1) for i in range(0,N,2)][:n];X=[f(LE[0])]+[f(e) for e in RE]
    edge=lambda A,y:(lambda t:A[int(t)]*(1-t%1)+A[min(int(t)+1,len(A)-1)]*(t%1))(max(0,min(len(A)-1.001,y/16)))
    items=[]
    for q in v['items']:
        x,y,w,h,b=q['x'],q['y'],q['w'],q['h'],q['b']
        if q['k']==2: e=BB[q['n']];items.append([2,q['n'],round(x,1),round(y,1),q['z'],b,round(w,1),round(h,1),round(e[0]+e[2]/2,1),round(e[1]+e[3]/2,1)]);continue
        # a last small nudge for a name whose corner grazes the edge of its band
        half=w/2+(3 if q['k']==3 or q.get('away') else 1);F=[-.42,-.21,0,.21,.42];lo=max(edge(X[b],y+u*h) for u in F)+2;hi=min(edge(X[b+1],y+u*h) for u in F)-2
        d=(lo+hi)/2-x if lo+2*half>hi else max(0,lo-(x-half))-max(0,x+half-hi)
        if .2<abs(d)<14: x+=d
        items.append([3 if q['k']==3 else 4 if q.get('away') else 1,q['n'],round(x,1),round(y,1),q['f'],b,round(w,1),round(h,1)])
    # a living school can run a long way with nobody in it. Its name goes down the middle of it again, small, so that it isn't lost
    tails=[]
    for b in range(len(BS)):
        if X[b+1][-1]-X[b][-1]<4: continue
        I=sorted((q['y']-q['h']/2,q['y']+q['h']/2) for q in v['items'] if q['b']==b);at=max(I[0][1],0)
        for lo,hi in I[1:]+[(4330,4330)]:
            if lo-at>430:
                k_=max(1,round((lo-at)/950));tails+=[[b,round(at+(lo-at)*(j+.5)/k_)] for j in range(k_)]
            at=max(at,hi)
    big=max((q for q in v['items'] if q['k']==0 and not q.get('away')),key=lambda q:(q['f'],-abs(q['x']-sum(X[z][int(q['y']//16)] for z in(0,-1))/2)))
    top=min(q['y']-q['h']/2 for q in v['items'] if not q.get('away'))-40
    D[k]=dict(label=LABELS[k],st=16,focus=round(big['x']),top=round(top) if top>200 else 0,shade=v['shade'],bands=v['bands'],nl=f(v['nl']),nr=f(v['nr']),X=X,items=items,tails=tails)
# periods.py has years, the page has heights
AX=json.loads(re.search(r'AX0=(\[\[.*?\]\]),',s)[1]);yat=lambda t:next(u+(v-u)*(t-a)/(b-a) for (a,u),(b,v) in zip(AX,AX[1:]) if t<=b) if t<AX[-1][0] else 4398
def eras(L):
    assert all(a[2]<=b[1] for a,b in zip(L,L[1:])) and all(q[1]<q[2] and len(q[5])>=1 for q in L),L[0]
    return [[q[0],round(yat(q[1]),1),round(yat(q[2]),1),q[3],q[4],next((u for u in q[5] if u[1]==':'),'')] for q in L]
assert set(ERAS)<=set(re.findall(r'class="s" data-i="(\w+)"',s)) and all(n in [b[0] for b in STREAMS[k]] for k in WITHIN for n in WITHIN[k])
# the pictures drawn for a school are all in the page, and marked, and each of them is in its stream
for k,L in PICS.items():
    for n,*_ in L: assert re.search(rf'<g class="ic(?: so sch" data-s="{k}|[^"]*" data-s="\w+)" data-t="{n}"',s) and any(q[0]==2 and q[1]==n for q in D[k]['items']),n
P={k:{'s':eras(L),**({'in':{n:eras(q) for n,q in WITHIN[k].items()}} if k in WITHIN else {})} for k,L in ERAS.items()}
js=open(H+'/streams.js',encoding='utf8').read().replace('/*DATA*/',json.dumps(D,ensure_ascii=False,separators=(',',':'))).replace('/*PERIODS*/',json.dumps(P,ensure_ascii=False,separators=(',',':')))
css=open(H+'/streams.css',encoding='utf8').read()
A,Z='/* streams within streams: made by tools/streams/build.py, so change it there */','/* streams within streams: end */'
def block(text,before,what):
    "swap in the new text where the old one was, or put it in for the first time"
    global s
    new=A+'\n'+text.strip('\n')+'\n'+Z+'\n';p=[m.start() for m in re.finditer(re.escape(A),s)];p=[i for i in p if (s.rfind('<style',0,i)>s.rfind('</style',0,i))==(what=='css')]
    assert len(p)<2,what
    if p: j=s.index(Z,p[0])+len(Z)+1;s=s[:p[0]]+new+s[j:];return
    assert s.count(before)==1,(what,s.count(before));j=s.rindex('\n',0,s.index(before))+1;s=s[:j]+new+s[j:]
def hook(old,new):
    "a small change to a line of the page's own"
    global s
    if s.count(new)==1: return
    assert s.count(old)==1 and new not in s,(s.count(old),old[:90]);s=s.replace(old,new)
block(css,'#con .badges{display:grid','css');block(js,'/* achievements: kept in this browser only */','js')
# the pictures that wait for their stream to be opened
def waits(m):
    if ' sch' in m[1]: return m[0]
    c=[x for x in m[1].split() if x!='so'];n=re.search(r'data-t="([^"]+)"',m[0])[1]
    if n in OPEN_ONLY: c.append('so');left.discard(n)
    return m[0].replace(f'class="{m[1]}"','class="'+' '.join(c)+'"',1)
left=set(OPEN_ONLY);s=re.sub(r'<g class="(ic(?: [^"]*)?)"[^>]*>',waits,s);assert not left,left
hook("svg.querySelectorAll('.ic.k0').length","svg.querySelectorAll('.ic:is(.k0,.so):not(.sch)').length")
hook("const visit=g=>{clear();","const SUB={on:null,hold:false,takes(){return false},open(){},shut(){}};\nconst visit=g=>{if(SUB.takes(g))return;clear();")
hook("const clear=()=>{lit=null;","const clear=()=>{if(SUB.on&&!SUB.hold)SUB.shut();lit=null;")
hook("filter(i=>vis(i)||SINCE(i));if(M.length)chips(cat($('con'),'','Goes with')","filter(i=>vis(i)||SINCE(i)||SUB.has?.(i));if(M.length)chips(cat($('con'),'','Goes with')")
hook("away=()=>{if(lit&&PH())","away=()=>{if((lit||SUB.on)&&PH())")
hook("const deep=()=>{if(K>=.395","const deep=()=>{if(!SUB.on&&K>=.395")
hook("folk([...svg.querySelectorAll(`.p[data-s=\"${id}\"]`)].map(g=>NM.indexOf(g.dataset.n)),$('con'))};\nconst person=","folk([...svg.querySelectorAll(`.p[data-s=\"${id}\"]`)].map(g=>NM.indexOf(g.dataset.n)),$('con'));if(!SUB.hold)SUB.open(id,!!t)};\nconst person=")
hook("glide=(where,spotOnly)=>{if(!PH())return;","glide=(where,spotOnly)=>{if(!PH()||SUB.on&&where.classList?.contains('tucked'))return;")
hook("most=Math.max(0,w-(MVB.key()==='seq'?500:open?300:360))","most=Math.max(0,w-(MVB.key()==='seq'?500:open?300:360)-(document.body.matches('.pers')?36:0))")
open(dst,'w',encoding='utf8',newline='').write(s);print('built',dst,f'({len(js)//1000} KB of it is the opened streams)')
