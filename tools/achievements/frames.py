"""Which part of its drawing each thought-experiment badge shows.   python3 frames.py ../../index.html

Prints the four numbers at the end of each line of TE in index.html: x, y, width and height, in the drawing's own units.
They put the middle of what's drawn in the middle of the badge, and make it as big as the round frame allows.
Run it when one of those pictures is redrawn, or a new one joins them, and copy its numbers over. Moving or resizing a picture on the map changes nothing.
Needs cairosvg, numpy and pillow.
"""
import io,re,sys
import cairosvg,numpy as np
from PIL import Image
s=open(sys.argv[1],encoding='utf8').read();i=s.index('const TE=[[');N=1200;O,S=-250,1100
for k in re.findall(r"\['(\w+)',",s[i:s.index('\n',i)]):
    g=re.search(r'<g class="ic[^"]*"[^>]* data-t="%s"[^>]*>(.*?</g>)</g>\s*(?=<g class=|</svg>)'%k,s,re.S).group(1)
    g=re.sub(r'^<rect[^>]*/><g( class="ib")? transform="[^"]*"',lambda m:'<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"' if m[1] else '<g',g)
    g=re.sub(r'var\(--\w+\)|currentColor','#fff',g).replace('<text ','<text stroke="none" ')
    png=cairosvg.svg2png(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{O} {O} {S} {S}">{g}</svg>'.encode(),output_width=N,output_height=N)
    Y,X=np.where(np.asarray(Image.open(io.BytesIO(png)).convert('RGBA'))[...,3]>40);X=O+X*S/N;Y=O+Y*S/N
    l,r,t,b=X.min(),X.max()+S/N,Y.min(),Y.max()+S/N;cx,cy=(l+r)/2,(t+b)/2
    # the picture has 54 by 48 px inside a circle of 72. Nothing goes further than 28.5 px from the middle
    z=min(28.5/np.hypot(X-cx,Y-cy).max(),52/(r-l),50/(b-t));w,h=54/z,48/z
    print(f"{k:12} '{round(cx-w/2)} {round(cy-h/2)} {round(w)} {round(h)}'")
