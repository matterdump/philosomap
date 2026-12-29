#!/usr/bin/env python3
# python3 check.py map.html : looks for names and pictures that overlap after 1990, with Detail off and on.
# Measures each name in Inter Medium, which is wider than the map's Alegreya Sans, so it errs on the safe side.
import re,sys,html
from PIL import ImageFont
s=open(sys.argv[1],encoding='utf8').read()
F={}
def font(z):
    if z not in F: F[z]=ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Medium.otf',int(round(z*10)))
    return F[z]
box=[]
for m in re.finditer(r'<g class="(p [^"]*)"[^>]*data-n="([^"]*)"><text x="([-\d.]+)" y="([-\d.]+)">([^<]*)</text>',s):
    cl,n,x,y,t=m.group(1),m.group(2),float(m.group(3)),float(m.group(4)),html.unescape(m.group(5))
    if y<4280: continue
    late=' l9' in cl; small=' k0' in cl
    z=10.5 if small else 17 if late else 18.5
    b=font(z).getbbox(t); w=(b[2]-b[0])/10; h=z*1.0
    box.append((n,x-w/2,y-h/2,x+w/2,y+h/2,small,late))
for m in re.finditer(r'<g class="ic lt l9"[^>]*aria-label="([^"]*)"[^>]*><rect x="([-\d.]+)" y="([-\d.]+)" width="([-\d.]+)" height="([-\d.]+)"',s):
    n,x,y,w,h=m.group(1),*map(float,m.groups()[1:])
    box.append(('picture: '+n,x,y,x+w,y+h,False,True))
H0,H1=map(float,re.search(r'const W=2840,H0=([\d.]+),H1=([\d.]+)',s).groups())
for detail in (False,True):
    B=[b for b in box if detail or not b[5]]
    bad=[(a[0],b[0]) for i,a in enumerate(B) for b in B[i+1:] if a[1]<b[3] and b[1]<a[3] and a[2]<b[4] and b[2]<a[4]]
    print('Detail','on ' if detail else 'off',len(B),'items,',len(bad),'overlaps',bad[:12])
low=[b[0] for b in box if b[6] and b[4]>H1-(H0-4310)*0.8]
print('names under the bottom strip:',low)
if len(sys.argv)>2:
    for detail in (True,):
        B=[b for b in box if detail or not b[5]]
        for i,a in enumerate(B):
            for b in B[i+1:]:
                if a[1]<b[3] and b[1]<a[3] and a[2]<b[4] and b[2]<a[4]:
                    print('  %s / %s: %.1f across, %.1f down'%(a[0],b[0],min(a[3],b[3])-max(a[1],b[1]),min(a[4],b[4])-max(a[2],b[2])))
