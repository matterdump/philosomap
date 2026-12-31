"""Turns the short notation of art*.py into the map's own SVG.
{y} fill gold, {-} no outline, {K} filled with the outline colour, {sy} drawn as a gold line, {w12} a line 12 wide"""
import re
F=dict(w='--iw',y='--iy',o='--io',r='--ir',p='--ip',v='--iv',s='--is',g='--ig',b='--ib',a='--ia',k='--ik')
def x(t):
    def r(m):
        c=m.group(1)
        if c=='-':return 'stroke="none"'
        if c=='K':return 'fill="currentColor"'
        if c=='0':return 'fill="none"'
        if re.fullmatch(r'w[\d.]+',c):return f'stroke-width="{c[1:]}"'
        if re.fullmatch(r's[a-z]',c) and c[1] in F:return f'stroke="var({F[c[1]]})"'
        if c in F:return f'fill="var({F[c]})"'
        return m.group(0)
    t=t.replace('}{','} {')
    t=re.sub(r'\{([\w.-]+)\}',r,t)
    return re.sub(r'>\s+<','><',re.sub(r'\s*\n\s*','',t)).strip()
A={} # name: (drawing, outline width or None, animation or None, new transform or None)
def art(n,d,sw=None,mo=None,at=None):A[n]=(x(d),sw,mo.strip() if isinstance(mo,str) else mo,at)
# a person: gold head, coloured body over a dark one, dark limbs
def man(body,arms,legs,head,col,r=43,w=62,aw=29,lw=35,extra=''):
    return f'<circle {{y}} cx="{head[0]}" cy="{head[1]}" r="{r}"/>'
# ---- recolouring a drawing whose shapes are good as they are. The parts keep their places, so that it goes on moving as before
import json,pathlib
import xml.etree.ElementTree as ET
_old=None
def old(n):
    global _old
    if _old is None:_old=json.loads((pathlib.Path(__file__).with_name('before.json')).read_text(encoding='utf8'))
    return ET.fromstring('<r xmlns:xlink="http://www.w3.org/1999/xlink">'+_old[n]+'</r>')
CO='(?:[wyorpvsgbak])'
def paint(n,ops,sw=None,mo=None,at=None,W=16):
    """ops: place in the drawing -> what it becomes. 'y' gold with an outline W wide, 'y9' an outline 9 wide, 'y0' none, 'y9!' with its holes left open, 'sy' a gold line,
    'K' solid dark, 'D9' a dark line 9 wide, 'body:r' a thick limb with a red stripe down it, 'body:r40' the same 40 wide, 'wrap:y' gold, in a group of its own, '<...' other drawing in its place (in the short notation), '' gone, 'keep' as it is.
    A place can be a list with commas, or 3-7"""
    r=old(n);O={}
    for k,v in ops.items():
        for q in k.split(','):
            m=re.fullmatch(r'((?:\d+\.)*)(\d+)-(\d+)',q)
            for i in([f'{m[1]}{j}' for j in range(int(m[2]),int(m[3])+1)] if m else [q]):O[i]=v
    used=set()
    def do(e,path,fill,stroke):
        for j,c in enumerate(list(e)):
            p=f'{path}{j}'
            if c.tag=='text' and p not in O:
                if 'var(--h)' in c.get('style',''):c.set('style',c.get('style').replace('var(--h)','currentColor'))
                continue
            if c.tag in('clipPath','mask','linearGradient','text') and p not in O:continue
            a=c.attrib
            if 'stroke-dasharray' in a and 'stroke-linecap' not in a:a['stroke-linecap']='butt'
            f=a.get('fill',fill);s=a.get('stroke',stroke);v=O.get(p)
            if v is not None:used.add(p)
            if v is None or v=='keep':
                if c.tag!='g' and s is None:a['stroke']='none'
                do(c,p+'.',f,s);continue
            if v.startswith('<') or v=='':
                t=ET.fromstring('<g>'+x(v)+'</g>');t=t[0] if len(t)==1 else t
                e.remove(c);e.insert(j,t);continue
            if v.startswith('body:'):
                w=float(v[6:] or a.get('stroke-width',62));a['stroke-width']=f'{w:g}';g=ET.Element('g');g.append(c);d=ET.SubElement(g,c.tag,dict(a));d.set('stroke',f'var({F[v[5]]})');d.set('stroke-width',f'{w*.5:g}');e.remove(c);e.insert(j,g);continue
            if v.startswith('wrap:'):
                g=ET.Element('g');g.append(c);e.remove(c);e.insert(j,g);v=v[5:]
            if v.startswith('set:'):
                for z in v[4:].split(';'):
                    k_,z_=z.split('=',1);a[k_]=z_
                    if not z_:del a[k_]
                do(c,p+'.',a.get('fill',fill),a.get('stroke',stroke));continue
            m=re.fullmatch(r'D([\d.]*)',v)
            if m:
                a['stroke']='currentColor'
                if m[1]:a['stroke-width']=m[1]
                continue
            if v=='K':a['fill']='currentColor';a['stroke']='none';continue
            m=re.fullmatch(r's([a-z])([\d.]*)',v)
            if m and m[1] in F:
                a['stroke']=f'var({F[m[1]]})'
                if m[2]:a['stroke-width']=m[2]
                continue
            m=re.fullmatch(r'([a-z])([\d.]*)(!?)',v);assert m and m[1] in F,(n,p,v)
            a['fill']=f'var({F[m[1]]})'
            if m[2]=='0':a['stroke']='none';a.pop('stroke-width',None)
            else:
                a['stroke']='currentColor'
                if m[2]:a['stroke-width']=m[2]
                elif s is None or 'stroke-width' not in a:a['stroke-width']=f'{W:g}'
                if c.tag!='g' and not m[3]:a.pop('fill-rule',None)
    do(r,'',None,None);assert used==set(O),(n,set(O)-used)
    def tidy(e,fill,stroke):
        for c in list(e):
            a=c.attrib
            if c.tag=='text':c.tail=None;continue
            if c.tag in('clipPath','mask'):continue
            for k in('stroke-linecap','stroke-linejoin'):
                if a.get(k)=='round':del a[k]
            if a.get('fill')==fill:del a['fill']
            if a.get('stroke')==stroke:del a['stroke']
            if a.get('stroke')=='none':a.pop('stroke-width',None)
            tidy(c,a.get('fill',fill),a.get('stroke',stroke));c.tail=None
            if c.tag!='text':c.text=None
    tidy(r,'none','currentColor')
    d=''.join(ET.tostring(c,encoding='unicode') for c in r).replace(' />','/>')
    d=re.sub(r' xmlns:\w+="[^"]*"','',d).replace('ns0:','xlink:')
    A[n]=(d,sw,mo.strip() if isinstance(mo,str) else mo,at)
