import sys;sys.path.insert(0,'.');from late import *
def f1(v): return ('%.1f'%v).rstrip('0').rstrip('.')
def build(src,dst):
    s=open(src,encoding='utf8').read();Z=json.load(open('late.json'));Y=lambda y:Y0+(y-Y0)*F_
    def one(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
    for t in late_items(False)+late_items(True):
        X=t.src;x,y=Z[('k0:' if t.kind==3 else '')+t.n];y+=Y0
        if t.kind!=2:
            f=t.size/X['fs'];m=re.search(r'(<g class="p k%d l9" data-s="%s"[^>]*data-n="%s"[^>]*>)((?:<text[^>]*>[^<]*</text>)+)(</g>)'%(X['k'],X['s'],re.escape(X['n'])),s);assert m,X['n']
            if t.wrap: T_=''.join(f'<text x="{f1(x)}" y="{f1(y+(i-(len(t.wrap)-1)/2)*t.lh+(X["pts"][0][1]-t.oy)*f)}">{l}</text>' for i,l in enumerate(t.wrap))
            else: T_=''.join(f'<text x="{f1(x+(a-t.ox)*f)}" y="{f1(y+(c-t.oy)*f)}">{l}</text>' for (a,c),l in zip(X['pts'],X['tx']))
            h=m[1]
            if abs(t.size-(29 if X['k'] else 10.5))>.05: h=h[:-1]+f' style="font-size:{f1(t.size)}px">'
            s=s[:m.start()]+h+T_+m[3]+s[m.end():]
        else:
            m=re.search(r'<g class="ic lt l9" data-s="[^"]*" data-t="%s"'%X['n'],s);a=m.start();e=s.index('\n<g class="',a+5);l=s[a:e];f=t.f;mp=lambda px,py:(x+(px-t.ox)*f,y+(py-t.oy)*f)
            TR=r'translate\(([-\d.]+)[ ,]([-\d.]+)\) scale\(([-\d. ]+)\)'
            tr=lambda q:(lambda p:f'translate({f1(p[0])} {f1(p[1])}) scale('+' '.join('%.5f'%(float(v)*f) for v in q[3].split())+')')(mp(float(q[1]),float(q[2])))
            def was(q):
                v=list(map(float,q[1].split()));p=mp(v[0],v[1]);return 'data-was="%s %s %s %s;%s"'%(f1(p[0]),f1(p[1]),f1(v[2]*f),f1(v[3]*f),re.sub(TR,tr,q[2]))
            l=re.sub(r'data-was="([^;"]+);([^"]+)"',was,l,count=1)
            l,c=re.subn(r'<rect x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="transparent"/><g transform="'+TR+'"',lambda q:(lambda p,k:f'<rect x="{f1(p[0])}" y="{f1(p[1])}" width="{f1(float(q[3])*f)}" height="{f1(float(q[4])*f)}" fill="transparent"/><g transform="'+re.sub(TR,tr,k)+'"')(mp(float(q[1]),float(q[2])),re.search(TR,q[0])[0]),l,count=1);assert c==1,X['n']
            s=s[:a]+l+s[e:]
    # the streams below 1990, stretched
    n=0
    def path(m):
        nonlocal n;n+=1
        return m[1]+re.sub(r'(-?[\d.]+) (-?[\d.]+)',lambda q:q[1]+' '+f1(min(H1_+4,Y(float(q[2])))),m[2])+'"'
    s=re.sub(r'(<path class="(?:s|bd) lt"[^>]* d=")([^"]+)"',path,s);print('streams and lines stretched:',n)
    one('H1=5242,',f'H1={H1_},');one('[[2000, 4547.4], [2010, 4767], [2020, 4986.6]]',str([[a,round(Y(b),1)] for a,b in((2000,4547.4),(2010,4767),(2020,4986.6))]));one('translateY(844px)',f'translateY({E_new}px)');one('late?5187:4343',f'late?{4343+E_new}:4343')
    one('#map .l9{font-size:17px}','#map .l9{font-size:29px}')
    open(dst,'w',encoding='utf8').write(s);print('built',dst)
if __name__=='__main__':
    for a in('outg','outc'): build(a+'/index.html',a+'/late.html')
