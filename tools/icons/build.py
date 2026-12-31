"""Puts the drawings in art*.py into index.html.   python3 tools/icons/build.py [index.html]
Safe to run again. It changes only what's inside each picture, and how it moves: places, sizes, names, stories and links stay as they are in index.html."""
import re,sys,glob,importlib,pathlib
sys.dont_write_bytecode=True
HERE=pathlib.Path(__file__).resolve().parent;sys.path.insert(0,str(HERE))
import kit
for f in sorted(HERE.glob('art*.py')):importlib.import_module(f.stem)
def group(s,i):
    d=0
    for t in re.finditer(r'<g\b[^>]*?(/?)>|</g>',s[i:]):
        d+=-1 if t.group(0)=='</g>' else t.group(1)!='/'
        if d==0:return i+t.end()
def entry(s,i):
    "the end of the arrow function that starts at i: the first comma or bracket that isn't inside anything"
    st=[];n=i
    while n<len(s):
        c=s[n];q=st[-1] if st else ''
        if q in('"',"'",'`'):
            if c=='\\':n+=2;continue
            if c==q:st.pop()
            elif q=='`' and s.startswith('${',n):st.append('$');n+=2;continue
        elif s.startswith('//',n) and s[n-1] in ' \n\t':n=s.index('\n',n)
        elif c in '"\'`':st.append(c)
        elif c in '([{':st.append(c)
        elif c in ')]}':
            if not st:return n
            st.pop()
        elif c==',' and not st:return n
        n+=1
def size(b):
    m=re.search(r'<rect[^>]*/><g[^>]*transform="translate\([^)]*\) scale\(-?([\d.]+)',b);return float(m.group(1))
CSS="""/* the pictures: an outline in one dark colour, filled from ten soft, flat ones. tools/icons/README.md */
:root{--ik:#2b1040;--iw:#fdf6e6;--iy:#f4d484;--io:#eba877;--ir:#df8080;--ip:#f2bccb;--iv:#b8a6e3;--is:#a9d2ec;--ig:#9bd0a8;--ib:#c29c7a;--ia:#d5cfda}
.ib{fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round}.ib text{stroke:none}
/* with the lights down, the one that's picked keeps its colours and gets a rim of light */
#map.dim :is(.ic,.way):is(.on,.to):not(.in)>.ib,#sub:is(.one,.dimmed) .qi .ib{color:var(--ik)}#map.dim :is(.ic,.way):is(.on,.to):not(.in)>.ib{filter:drop-shadow(0 0 5px #fff6)drop-shadow(0 0 2px var(--rim,#fff))}#map.dim :is(.ic,.way).on{--rim:#ffd36b}#map.dim .way:is(.on,.to):not(.in)>.ib text{fill:var(--ik)!important}
"""
def prep(s):
    "the page's own part, done once: the colours, and what a movement needs to draw in them"
    if '.ib{' in s:return s
    for a,b in[('#map .ic{color:var(--mi,#17191f);',CSS+'#map .ic{color:var(--ik);'),('#map .ic>g path{paint-order','#map .ic>g:not(.ib) path{paint-order'),('#sub .qi{color:var(--mi,#17191f)}','#sub .qi{color:var(--ik)}'),
     ("E.forEach(x=>{x.style.display='none';ex.push(x)})","E.forEach(x=>{x.style.display='none';if(!x.hasAttribute('stroke'))x.setAttribute('stroke','none');ex.push(x)})"),
     # the man who gets lost on his way to Mars, drawn as in the teletransporter, with a pale rim to stand out against the house
     ('<circle cx="110" cy="176" r="34" fill="currentColor"/><path stroke-width="50" d="M110 254V330"/><path class="ar"','<circle cx="110" cy="176" r="34" fill="var(--iy)" stroke-width="14"/><path stroke-width="54" d="M110 254V330"/><path stroke="var(--ir)" stroke-width="27" d="M110 254V330"/><path class="ar"'),
     ('<path fill="currentColor" d="M86 484V372L50 356V500Z"/>','<path fill="var(--ib)" stroke="currentColor" stroke-width="14" stroke-linejoin="round" d="M86 484V372L50 356V500Z"/>'),
     ("halo.querySelector('circle').setAttribute('r',47)","halo.querySelector('circle').setAttribute('r',47);halo.querySelector('circle').setAttribute('fill','currentColor')"),
     ("f.style.color=dim?'#ffd36b':'#17191f';door.style.color=dim?'#fff':'#17191f';halo.style.color=q.style.stroke=dim?'#1b1f27':'#5596da';","f.style.color='var(--ik)';halo.style.color=q.style.stroke='#fdf6e6';"),
     # badges: ink on a pale disc, as on the map; in grey until they're earned
     ('#con .disc path[data-mary],#info .unlocked .disc path[data-mary]{fill:#232936}\n',''),
     ("if(k==='mary')c.querySelectorAll('path[fill=\"#fff\"]').forEach(p=>p.setAttribute('data-mary',''));",''),
     ('#con .badge.secret .disc{','#con .badge .disc:has(.ib) svg,#info .unlocked .disc:has(.ib) svg{color:var(--ik)!important}#con .badge.dark .disc:has(.ib) svg{filter:grayscale(1)}#con .badge.got .disc:has(.ib),#info .unlocked .disc:has(.ib){background:#fdf0dc!important}\n#con .badge.secret .disc{'),
     ('p.fresh?.();p.show();on.add(p)','p.fresh?.();p.show();p.draw(0,0,0,p);on.add(p)')]:
        assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
    # the Middle Way's signpost isn't one of the pictures, but it stands among them
    i=s.index('data-t="way"');j=s.index('/>',i)+2;e=s.index('</g>',j);w=s[j:e]
    L=re.findall(r'<path[^>]*/>|<text.*?</text>',w,re.S);assert len(L)==9
    d=lambda k:re.search(r' d="([^"]*)"',L[k]).group(1);t=[re.search(r'transform="[^"]*"',L[k]).group(0) for k in(7,8)]
    n=f'<path fill="var(--ib)" d="{d(0)}"/><path fill="var(--ib)" d="{d(1)}"/><path fill="var(--iy)" d="{d(2)}"/><g></g>{L[4]}<path stroke-width="14" d="{d(5)}"/><g></g><path fill="var(--ig)" stroke-width="13" {t[0]} d="{d(7)}"/><path fill="var(--ig)" stroke-width="17" {t[1]} d="{d(8)}"/>'
    s=s[:j]+f'<g class="ib" stroke-width="19">{n}</g>'+s[e:]
    a="way:p=>{const w=p.g('3-5')";assert a in s;s=s.replace(a,"way:p=>{const w=p.g('1.2-4')").replace('p.w1=p.g(8,9)',"p.w1=p.g('1.7','1.8')")
    return s
def prep2(s):
    "the same for the small ones in Detail: the person who walks about in some of them, and the hazelnut that drops to the squirrel"
    for a,b in[('<circle cy="-119" r="18" fill="currentColor" stroke="none"/><path stroke-width="28" d="M0 -86V-58"/><path stroke-width="13" d="M0 -48L8 -24L6 0M0 -48L-8 -24L-14 0"/><path stroke-width="11" d="M0 -90L-13 -68L-5 -50M0 -90L13 -70L24 -58"/></g>','<circle cy="-121" r="17" fill="var(--iy)" stroke-width="11"/><g><path stroke-width="33" d="M0 -86V-58"/><path stroke="var(--ir)" stroke-width="15" d="M0 -88V-56"/></g><path stroke-width="14" d="M0 -48L8 -24L6 0M0 -48L-8 -24L-14 0"/><path stroke-width="12" d="M0 -90L-13 -68L-5 -50M0 -90L13 -70L24 -58"/></g>'),
     ('<g><g mask="url(#nutm)">\'+root.innerHTML+','<g><g class="ib" stroke-width="\'+root.getAttribute(\'stroke-width\')+\'" mask="url(#nutm)">\'+root.innerHTML+'),
     ("f.style.color=dim?'#ffd36b':'#17191f';f.style.setProperty('--h',dim?'#17191f':t<L-.3?'#e9e4f7':'#a6d57a');","f.style.color='var(--ik)';"),
     ("e.setAttribute('r',.75);e.setAttribute('fill','currentColor')","e.setAttribute('r',.75);e.setAttribute('fill','var(--ib)')")]:
        if b in s:continue
        assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
    return s
def put(s):
    s=prep2(prep(s))
    for n,(d,sw,mo,at) in kit.A.items():
        i=re.search(r'<g class="(?:ic|dv)[^"]*"[^>]* data-t="%s"[^>]*>'%n,s)
        e=group(s,i.start());b=s[i.start():e];j=b.index('/>',b.index('<rect'))+2
        k=size(b);w=sw or round((2.6 if re.match(r'<g class="ic k0"',b) else 4.5)/k)
        m=re.match(r'<g[^>]*?transform="([^"]*)"',b[j:]);t=at or m.group(1);z=group(b,j)
        s=s[:i.start()]+b[:j]+f'<g class="ib" transform="{t}" stroke-width="{w}">{d}</g>'+b[z:]+s[e:]
        if mo:
            a=s.index('\nconst MO={');m=re.compile(r'(?:\n|,)\s*(%s:p=>)'%n).search(s,a)
            z=entry(s,m.start(1)+len(n)+4);old=s[m.start(1):z]
            if isinstance(mo,str):new=mo.rstrip(',')
            else:
                new=old
                for *X,y in mo: # one or more old wordings, then the new one
                    if y in new and not any(x in new.replace(y,'') for x in X):continue
                    x=next((x for x in X if x in new),None);assert x,(n,X[0][:60]);new=new.replace(x,y)
            s=s[:m.start(1)]+new+s[z:]
    return s
if __name__=='__main__':
    p=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else HERE.parents[1]/'index.html')
    s=p.read_text(encoding='utf8');was=len(s.encode());s=put(s);p.write_text(s,encoding='utf8')
    print(len(kit.A),'pictures;',was,'->',len(s.encode()),'bytes')
