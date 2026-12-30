import sys;sys.path.insert(0,'.');from run1 import *
import random
def bez(p,n=44): 
    t=np.linspace(0,1,n)[:,None];p=np.array(p,float);return (1-t)**3*p[0]+3*(1-t)**2*t*p[1]+3*(1-t)*t*t*p[2]+t**3*p[3]
IT=5000
def arrows(I,pos):
    ix={t.n:i for i,t in enumerate(I)};B=lambda n:(lambda i:(pos[i][0]+bb(I[i].r)[0],pos[i][1]+bb(I[i].r)[1],pos[i][0]+bb(I[i].r)[2],pos[i][1]+bb(I[i].r)[3]))(ix[n])
    base={'tochina':[(699,704),(699,740),(429,756),(369,756)],'baghdad':[(1988.8,942),(2006.1,979),(1874.9,996),(1809.6,996)],'returns':[(1539.7,1163),(1542.9,1204),(2061.8,1225),(2110.2,1225)],'clock':[(2323.7,2002),(2345.2,2160),(1831.4,2128),(1493.9,2120)],'brentano':[(1750,2568),(1740,2646),(1300,2659),(1106,2709)],'plato':[(1730,1446),(1921,1458),(2005.6,1486),(2193.1,1494)],'lewis':[(2319,3060),(2117,3078),(1963,3235),(1792,3336)]}
    a,ib,h,k,br,hu,pl,fi,le,qu,cl,ff=[B(n) for n in('Asaṅga','Ibn Bājja','Hume','Kant','Brentano','Husserl','Plethon','Ficino','C. I. Lewis','Quine','(clock)','al-Fārābī')]
    my=lambda b:(b[1]+b[3])/2;mx=lambda b:(b[0]+b[2])/2
    ends={'tochina':((a[2]+36,my(a)),(369,my(a)+52)),'baghdad':((1988.8,942),(1809.6,996)),'returns':((ib[2]+32,my(ib)),(2110,my(ib)+62)),'clock':((mx(h)-10,h[3]+9),(cl[2]+14,my(cl)-6)),'brentano':((mx(br)-19,br[3]+9),(mx(hu)+40,hu[1]-10)),'plato':((pl[2]+8,my(pl)+2),(fi[0]-11,my(fi))),'lewis':((le[0]-9,my(le)+2),(mx(qu)+30,qu[1]-10))}
    R=[];
    for i,t in enumerate(I):
        if t.kind==4 and t.n!='#circle': 
            if t.n not in('#axialt','#lumt','#darkt') : continue
        for r in t.r: R.append((pos[i][0]+r[0],pos[i][1]+r[1],pos[i][0]+r[2],pos[i][1]+r[3],{0:1,1:.35,2:.6,4:.8,3:1}[t.kind],t.n))
    RA=np.array([r[:5] for r in R]);out={};rng=np.random.default_rng(3)
    skip={'tochina':[],'returns':['Ibn Bājja'],'clock':['Hume','(clock)'],'brentano':['Brentano','Husserl'],'plato':['Plethon','Ficino'],'lewis':['C. I. Lewis','Quine'],'baghdad':[]}
    for n,b in base.items():
        t0,h0=map(np.array,ends[n]);b=np.array(b,float);s=(h0-t0)/np.where(np.abs(b[3]-b[0])<1,1,b[3]-b[0]);c1=t0+(b[1]-b[0])*[abs(s[0]),1] if n in('tochina','baghdad','returns','clock') else t0+(b[1]-b[0])*s;c2=h0+(b[2]-b[3])*[abs(s[0]),1]
        q0=np.array([t0,c1,c2,h0],float);M=np.array([r[5] not in skip[n] for r in R]);A=RA[M];fix_t=n not in('baghdad',)
        def cost(q):
            c=bez(q);x=c[:,0][:,None];y=c[:,1][:,None];m=7
            ox=np.minimum(x-A[:,0]+m,A[:,2]+m-x);oy=np.minimum(y-A[:,1]+m,A[:,3]+m-y);d=np.minimum(ox,oy);d=np.where(d>0,d+3,0)*A[:,4];e=d.sum()
            seg=np.diff(c,axis=0);ang=np.unwrap(np.arctan2(seg[:,1],seg[:,0]));e+=np.abs(np.diff(ang)).sum()*6
            return e+np.abs(q-q0).sum()*.012
        tries=[]
        for rs in range(5):
            rng=np.random.default_rng(rs)
            best=q0.copy();best[1:3]+=rng.normal(size=(2,2))*[90,40]*(rs>0);e=cost(best);T=30;cur=best.copy();ce=e
            for it in range(IT):
                q=best.copy() if it%3 else cur.copy();z=1.2-it/IT
                j=rng.integers(1,4);q[j]+=rng.normal(size=2)*np.array([60,26] if j<3 else [18,9])*z
                if not fix_t and rng.random()<.3:q[0]+=rng.normal(size=2)*[20,9]*z
                if n in('plato','clock','brentano','lewis') : q[3]=np.clip(q[3],h0-[26 if n!='plato' else 0,8],h0+[26 if n!='plato' else 0,8])
                ne=cost(q)
                if it==0: cur=q;ce=ne
                if ne<ce or rng.random()<math.exp(-(ne-ce)/max(.1,T*(1-it/IT))): cur=q;ce=ne
                if ne<e: best=q;e=ne
            tries.append((e,rs,best))
        e,_,best=min(tries,key=lambda r:r[:2])
        c=bez(best);hits=sorted({R[i][5] for i in range(len(R)) if M[i] and R[i][5]!='#circle' and ((c[:,0]>R[i][0])&(c[:,0]<R[i][2])&(c[:,1]>R[i][1]+1)&(c[:,1]<R[i][3]-1)).any()})
        out[n]=best.round(1).tolist();print('  arrow',n,'cost',round(e),'crosses',hits)
    return out
def f1(v): return ('%.1f'%v).rstrip('0').rstrip('.')
def build(src,dst,I,pos,AR,small=None):
    """small: list of (item,x,y) for the small print"""
    s=open(src,encoding='utf8').read();ix={t.n:i for i,t in enumerate(I)};at={t.n:pos[i] for i,t in enumerate(I)};LI=s.split('\n');where={}
    def one(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
    items=[(t,*pos[i]) for i,t in enumerate(I) if t.kind!=4]+(small or [])
    for t,x,y in items:
        X=t.src
        mp=lambda px,py,f:(x+(px-t.x0)*f,y+(py-t.y0)*f)
        if t.kind in(0,3):
            f=t.size/X['fs'];b=t.bw;cx,cy=(b[0]+b[2])/2,(b[1]+b[3])/2
            m=re.search(r'(<g class="p k%d(?: k0)?" data-s="%s"[^>]*data-n="%s"[^>]*>)((?:<text[^>]*>[^<]*</text>)+)(</g>)'%(X['k'],X['s'],re.escape(X['n'])),s);assert m,X['n']
            if t.wrap: T=''.join(f'<text x="{f1(x)}" y="{f1(y+(i-(len(t.wrap)-1)/2)*t.lh+(X["pts"][0][1]-cy)*f)}">{l}</text>' for i,l in enumerate(t.wrap))
            else: T=''.join(f'<text x="{f1(x+(a-cx)*f)}" y="{f1(y+(c-cy)*f)}">{l}</text>' for (a,c),l in zip(X['pts'],X['tx']))
            h=m[1]
            if abs(t.size-SZ[X['k']])>.05: h=h[:-1]+f' style="font-size:{f1(t.size)}px">'
            s=s[:m.start()]+h+T+m[3]+s[m.end():]
        elif t.kind==1 or t.kind==5:
            m=re.search(r'<g class="name[^"]*" data-s="%s" data-l="%s".*?</g>'%(X['s'],re.escape(X['n'])),s);l=m[0];f=t.f
            l=re.sub(r'font-size:([\d.]+)px;stroke-width:([\d.]+)px',lambda q:f'font-size:{f1(float(q[1])*f)}px;stroke-width:{f1(float(q[2])*(1+(f-1)*.6))}px',l);cnt=[0]
            l=re.sub(r'x="([-\d.]+)" y="([-\d.]+)"',lambda q:'x="%s" y="%s"'%tuple(map(f1,mp(float(q[1]),float(q[2]),f))),l);s=s[:m.start()]+l+s[m.end():]
        elif t.kind==2 and X['way']:
            m=re.search(r'(data-t="way"[^>]*transform=")translate\(([\d.]+) ([\d.]+)\) scale\(([\d.]+)\)',s);p=mp(float(m[2]),float(m[3]),t.f);s=s[:m.start()]+m[1]+f'translate({f1(p[0])} {f1(p[1])}) scale({float(m[4])*t.f:.4f})'+s[m.end():]
        else:
            m=re.search(r'<g class="ic(?: k0)?" data-s="[^"]*" data-t="%s"'%X['n'],s);a=m.start();e=s.index('\n<g class="',a+5);l=s[a:e];f=t.f
            tr=lambda q:(lambda p:f'translate({f1(p[0])} {f1(p[1])}) '+'scale('+' '.join('%.5f'%(float(v)*f) for v in q[3].split())+')')(mp(float(q[1]),float(q[2]),f))
            TR=r'translate\(([-\d.]+)[ ,]([-\d.]+)\) scale\(([-\d. ]+)\)'
            def was(q):
                v=list(map(float,q[1].split()));p=mp(v[0],v[1],f);return 'data-was="%s %s %s %s;%s"'%(f1(p[0]),f1(p[1]),f1(v[2]*f),f1(v[3]*f),re.sub(TR,tr,q[2]))
            l=re.sub(r'data-was="([^;"]+);([^"]+)"',was,l,count=1)
            l,c=re.subn(r'<rect x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="transparent"/><g transform="'+TR+'"',lambda q:(lambda p,k:f'<rect x="{f1(p[0])}" y="{f1(p[1])}" width="{f1(float(q[3])*f)}" height="{f1(float(q[4])*f)}" fill="transparent"/><g transform="'+re.sub(TR,tr,k)+'"')(mp(float(q[1]),float(q[2]),f),re.search(TR,q[0])[0]),l,count=1);assert c==1,X['n']
            l=re.sub(r'<text class="pun" x="([-\d.]+)" y="([-\d.]+)"([^>]*)>',lambda q:'<text class="pun" x="%s" y="%s" style="font-size:%spx"%s>'%(*map(f1,mp(float(q[1]),float(q[2]),f)),f1(18*f),q[3]),l)
            s=s[:a]+l+s[e:]
    # moment lines, and the list that goes with them
    L=lines_main()
    for i,(n,off,x,y) in enumerate(L):
        if n: k=ix[n];y=pos[k][1]+y;x=pos[k][0]+bb(I[k].r)[2]+off
        X,Y=f1(x),f1(y);m=re.search(r'<g class="ld" data-m="%d">.*?</g>'%i,s);s=s[:m.start()]+f'<g class="ld" data-m="{i}"><path class="lh" d="M{X} {Y}H2840"/><path d="M{X} {Y}H2840"/><circle cx="{X}" cy="{Y}" r="6"/></g>'+s[m.end():]
        C=re.search(r'const C=\[\[.*?\]\];',s,re.S);parts=re.split(r'(?<=\d)\], (?=\[")',C[0]);assert len(parts)==42
        parts[i]=re.sub(r', [\d.]+, [\d.]+(\]\];)?$',lambda q:f', {X}, {Y}'+(q[1] or ''),parts[i]);s=s[:C.start()]+'], '.join(parts)+s[C.end():]
    for n,q in AR.items():
        d='M%s,%sC%s,%s %s,%s %s,%s'%tuple(f1(v) for p in q for v in p);m=re.search(r'<g class="an" [^>]*data-(?:t|w)="%s".*?</g>'%n,s);s=s[:m.start()]+re.sub(r' d="[^"]+"',f' d="{d}"',m[0])+s[m.end():]
    cx,cy,r=VC
    one('<circle cx="1667" cy="3028" r="98"/><path id="arc" d="M1560 3028a107 107 0 0 1 214 0"/>',f'<circle cx="{cx}" cy="{cy}" r="{r}"/><path id="arc" d="M{cx-r-10} {cy}a{r+10} {r+10} 0 0 1 {2*r+20} 0"/>')
    one("vienna:'M1569 3028a98 98 0 1 0 196 0a98 98 0 1 0 -196 0Z'",f"vienna:'M{cx-r} {cy}a{r} {r} 0 1 0 {2*r} 0a{r} {r} 0 1 0 -{2*r} 0Z'");one('q=r+(top?26:0)','q=r+(top?33:0)')
    x0,y0,x1,y1=TURN;m=re.search(r'<g class="dv trn".*?</g>',s);l=m[0]
    l=re.sub(r'<rect [^>]*/>',f'<rect x="{x0-6}" y="{y0-40}" width="{x1-x0+44}" height="{y1-y0+42}" fill="transparent"/>',l,count=1)
    l=l.replace('M1941 2962H1945A37 37 0 0 1 1982 2999V3322',f'M{x0} {y0}H{x1-42}A42 42 0 0 1 {x1} {y0+42}V{y1-22}').replace('stroke-width="9.5"','stroke-width="12"').replace('M1965 3318H1999L1982 3342Z',f'M{x1-21} {y1-26}H{x1+21}L{x1} {y1+4}Z').replace('M1881 2945H1945A54 54 0 0 1 1999 2999V3189',f'M{x0-62} {y0-22}H{x1-42}A64 64 0 0 1 {x1+22} {y0+42}V{y0+260}').replace('startOffset="122"','startOffset="148"')
    s=s[:m.start()]+l+s[m.end():]
    one('<text x="947" y="285" ','<text x="947" y="281" ');one('style="font-size:54px" x="1554.1517110137158" y="1933"','style="font-size:65px" x="1554.2" y="1928"');one('style="font-size:42px" x="1446" y="3217"','style="font-size:50px" x="1446" y="3213"')
    # sizes
    for a,b in (('.k1{font-size:18.5px',f'.k1{{font-size:{SZ[1]}px'),('.k2{font-size:21px',f'.k2{{font-size:{SZ[2]}px'),('.k3{font-size:25.5px',f'.k3{{font-size:{SZ[3]}px'),('.k4{font-size:34px',f'.k4{{font-size:{SZ[4]}px'),('.k5{font-size:48px',f'.k5{{font-size:{SZ[5]}px'),('#map .axl text{font-size:62px','#map .axl text{font-size:74px'),('#map .vc text{font-size:17px','#map .vc text{font-size:22px'),('#map .trn text{font-size:22px!important','#map .trn text{font-size:27px!important'),('stroke-width:4.1}','stroke-width:5}'),('#map .ld .lh:hover~circle{r:7}','#map .ld .lh:hover~circle{r:9}'),('r:7.5}','r:9.5}')): one(a,b)
    # the two pictures that travel: the squirrel's hazelnut, and the traveller who comes out of the Chinese room
    q=at['(squirrel)'];t=I[ix['(squirrel)']];S=lambda px,py:(q[0]+(px-t.x0)*t.f,q[1]+(py-t.y0)*t.f);p=S(2421.2,2802.4);one('X1=2421.2,Y1=2802.4,S1=.027',f'X1={f1(p[0])},Y1={f1(p[1])},S1={.027*t.f:.4f}')
    nut=[(t,x,y) for t,x,y in (small or []) if t.n=='(nut)']
    if nut: t,x,y=nut[0];one('translate(${X0} ${1420.6})',f'translate(${{X0}} ${{{f1(1420.6+y-t.y0)}}})')
    q=at['(room)'];t=I[ix['(room)']];one('f.innerHTML=`<g transform="translate(1579 3856.9)',"f.setAttribute('transform','translate(%s %s) scale(%s)');f.innerHTML=`<g transform=\"translate(1579 3856.9)"%(f1(q[0]-t.x0*t.f),f1(q[1]-t.y0*t.f),t.f))
    open(dst,'w',encoding='utf8').write(s)
