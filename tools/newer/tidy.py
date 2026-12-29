#!/usr/bin/env python3
# python3 tidy.py in.html out.html : nudges names after 1990 sideways where they touch another name or a picture,
# measured in Inter Medium (wider than the map's own font). Pictures stay put.
import re,sys,html
from PIL import ImageFont
s=open(sys.argv[1],encoding='utf8').read()
F={z:ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Medium.otf',int(z)) for z in (105,170,185)}
def items():
    out=[]
    for m in re.finditer(r'<g class="(p [^"]*)"[^>]*data-n="([^"]*)"><text x="([-\d.]+)" y="([-\d.]+)">([^<]*)</text>',s):
        cl,n,x,y,t=m.group(1),m.group(2),float(m.group(3)),float(m.group(4)),html.unescape(m.group(5))
        if y<4280: continue
        z=105 if ' k0' in cl else 170 if ' l9' in cl else 185
        b=F[z].getbbox(t); w=(b[2]-b[0])/10+1
        out.append(dict(n=n,x=x,y=y,l=x-w/2,r=x+w/2,t=y-z/20,b=y+z/20,lab=True,late=' l9' in cl,m=m))
    for m in re.finditer(r'<g class="ic lt l9"[^>]*aria-label="([^"]*)"[^>]*><rect x="([-\d.]+)" y="([-\d.]+)" width="([-\d.]+)" height="([-\d.]+)"',s):
        x,y,w,h=map(float,m.groups()[1:]); out.append(dict(n='pic '+m.group(1),l=x,r=x+w,t=y,b=y+h,lab=False,late=True))
    return out
moved=[];skip=[]
def hit(a,b): return a['l']<b['r'] and b['l']<a['r'] and a['t']<b['b'] and b['t']<a['b']
I=items()
pairs=[(a,b) for i,a in enumerate(I) for b in I[i+1:] if hit(a,b)]
for a,b in pairs:
    mv=[q for q in (b,a) if q['lab'] and q['late'] and q['y']>4310]
    if not mv: skip.append((a['n'],b['n'])); continue
    ok=False
    for q in mv:
        o=b if q is a else a
        for dx in ((o['r']-q['l']+1.5),-(q['r']-o['l']+1.5)):
            if abs(dx)>14: continue
            nq=dict(q,l=q['l']+dx,r=q['r']+dx,x=q['x']+dx)
            if any(hit(nq,z) for z in I if z is not q): continue
            g=q['m'].group(0); ng=g.replace('<text x="%s"'%q['m'].group(3),'<text x="%.1f"'%nq['x'],1)
            assert s.count(g)==1; s=s.replace(g,ng); I[I.index(q)]=nq; moved.append((q['n'],round(dx,1))); ok=True; break
        if ok: break
    if not ok: skip.append((a['n'],b['n']))
open(sys.argv[2],'w',encoding='utf8').write(s)
print('moved',moved,'left',skip)
