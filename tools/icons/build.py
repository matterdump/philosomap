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
    m=re.search(r'<rect[^>]*/><g[^>]*transform="translate\([^)]*\) scale\(([\d.]+)\)',b);return float(m.group(1))
def put(s):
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
                for x,y in mo:
                    if y in new and x not in new.replace(y,''):continue
                    assert x in new,(n,x[:60]);new=new.replace(x,y)
            s=s[:m.start(1)]+new+s[z:]
    return s
if __name__=='__main__':
    p=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else HERE.parents[1]/'index.html')
    s=p.read_text(encoding='utf8');was=len(s.encode());s=put(s);p.write_text(s,encoding='utf8')
    print(len(kit.A),'pictures;',was,'->',len(s.encode()),'bytes')
