#!/usr/bin/env python3
# python3 render.py map.html out.png [detail] : a rough picture of the years since 1990, to check by eye.
import re,sys,html
from PIL import Image,ImageDraw,ImageFont
from geom import streams
s=open(sys.argv[1],encoding='utf8').read(); detail=len(sys.argv)>3
H1=float(re.search(r'const W=2840,H0=[\d.]+,H1=([\d.]+)',s).group(1))
Y0=4280; sc=0.75
im=Image.new('RGB',(int(2840*sc),int((H1-Y0)*sc)),'white'); d=ImageDraw.Draw(im)
for m in re.finditer(r'<path class="s lt"[^>]*?fill="(#[0-9a-f]{6})"[^>]*? d="([^"]*)"',s):
    pts=[(float(a)*sc,(float(b)-Y0)*sc) for a,b in re.findall(r'[ML]([-\d.]+) ([-\d.]+)',m.group(2))]
    d.polygon(pts,fill=m.group(1))
for m in re.finditer(r'<g class="ic lt l9"[^>]*><rect x="([-\d.]+)" y="([-\d.]+)" width="([-\d.]+)" height="([-\d.]+)"',s):
    x,y,w,h=map(float,m.groups()); d.rectangle([x*sc,(y-Y0)*sc,(x+w)*sc,(y+h-Y0)*sc],outline='#333',width=2)
F={}
for m in re.finditer(r'<g class="(p [^"]*)"[^>]*><text x="([-\d.]+)" y="([-\d.]+)">([^<]*)</text>',s):
    cl,x,y,t=m.group(1),float(m.group(2)),float(m.group(3)),html.unescape(m.group(4))
    if y<Y0 or ' l9' not in cl: continue
    small=' k0' in cl
    if small and not detail: continue
    z=10.5 if small else 17
    f=F.setdefault(z,ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Medium.otf',max(6,int(z*sc))))
    d.text((x*sc,(y-Y0)*sc),t,font=f,fill='#111',anchor='mm')
im.save(sys.argv[2]); print(im.size)
