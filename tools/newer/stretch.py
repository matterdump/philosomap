#!/usr/bin/env python3
# python3 stretch.py in.html out.html F FADE
# Makes the years since 1990 F times taller on the interactive map, and the faded strip with the question mark
# FADE high (it was 88). Moves the streams, the borders, the pictures and the names below 1990 to match.
import re,sys
src,out,F,FADE=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4])
s=open(src,encoding='utf8').read()
Y0=4310
S=lambda y:Y0+(y-Y0)*F if y>Y0 else y
def once(a,b):
    global s
    n=s.count(a)
    if n!=1: raise SystemExit('%d matches: %s'%(n,a[:90]))
    s=s.replace(a,b)
fmt=lambda v:('%.1f'%v).rstrip('0').rstrip('.')
# streams and borders after 1990: absolute M/L pairs
def path(m):
    d=re.sub(r'([ML])([-\d.]+) ([-\d.]+)',lambda q:q.group(1)+q.group(2)+' '+fmt(S(float(q.group(3)))),m.group(2))
    return m.group(1)+d+'"'
s,n1=re.subn(r'(<path class="(?:s|bd) lt"[^>]*? d=")([^"]*)"',path,s)
# the names
s,n2=re.subn(r'(<g class="p [^"]*\bl9\b[^"]*"[^>]*><text x="[-\d.]+" y=")([-\d.]+)"',lambda m:m.group(1)+fmt(S(float(m.group(2))))+'"',s)
# the pictures: move each by the shift of its middle
def ic(m):
    g=m.group(0); r=re.search(r'<rect x="[-\d.]+" y="([-\d.]+)" width="[-\d.]+" height="([-\d.]+)"',g)
    y,h=float(r.group(1)),float(r.group(2)); d=S(y+h/2)-(y+h/2)
    g=g.replace(r.group(0),r.group(0).replace('y="%s"'%r.group(1),'y="%s"'%fmt(y+d)),1)
    t=re.search(r'translate\(([-\d.]+) ([-\d.]+)\)',g)
    return g.replace(t.group(0),'translate(%s %s)'%(t.group(1),fmt(float(t.group(2))+d)),1)
s,n3=re.subn(r'<g class="ic lt l9"[^>]*><rect [^>]*/><g transform="translate\([^)]*\)',ic,s)
# the sizes and the years
H0n=Y0+FADE; H1n=round(S(4828)); d0=(FADE-88)/2
once('const W=2840,H0=4398,H1=4828,HM=4310,','const W=2840,H0=%s,H1=%d,HM=4310,'%(fmt(H0n),H1n))
once('AX1=[...AX0,...[[2000, 4441.9], [2010, 4563.9], [2020, 4685.9]]]','AX1=[...AX0,...[[2000, %s], [2010, %s], [2020, %s]]]'%tuple(fmt(S(v)) for v in (4441.9,4563.9,4685.9)))
once('#map.late :is(rect.nt[fill^=url],.unk){transform:translateY(430px)}','#map.late :is(rect.nt[fill^=url],.unk){transform:translateY(%spx)}'%fmt(H1n-H0n))
once("q.top=(late?4774:4343)*K+'px'","q.top=(late?%s:%s)*K+'px'"%(fmt(4343+d0+H1n-H0n),fmt(4343+d0)))
once('<svg id="map" viewBox="0 0 2840 4398"','<svg id="map" viewBox="0 0 2840 %s"'%fmt(H0n))
once('<rect class="nt" x="0" y="4310" width="2840" height="88" fill="url(#nt)"/>','<rect class="nt" x="0" y="4310" width="2840" height="%s" fill="url(#nt)"/>'%fmt(FADE))
once('<g class="unk" data-t="unk" aria-hidden="true"><rect x="1380" y="4324" width="80" height="70" fill="transparent"/><text class="t1" x="1420" y="4362">?</text><path d="M1396 4355l24 -22l24 22M1396 4376l24 -22l24 22"/></g>',
 '<g class="unk" data-t="unk" aria-hidden="true"><rect x="1380" y="%s" width="80" height="70" fill="transparent"/><text class="t1" x="1420" y="%s">?</text><path d="M1396 %sl24 -22l24 22M1396 %sl24 -22l24 22"/></g>'%tuple(fmt(v+d0) for v in (4324,4362,4355,4376)))
open(out,'w',encoding='utf8').write(s)
print('streams',n1,'names',n2,'pictures',n3,'H0',H0n,'H1',H1n)
