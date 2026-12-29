# Reads the stream shapes from the map, so new names can be placed inside their stream.
import re
def streams(s):
    out={}
    for m in re.finditer(r'<path class="(s(?: lt)?)" data-i="([^"]*)"[^>]*?d="([^"]*)"',s[:1000000]):
        cls,name,d=m.groups()
        pts=[];x=y=0.0
        for c,a in re.findall(r'([MLlmZz])([^MLlmZz]*)',d):
            v=[float(t) for t in re.findall(r'-?\d*\.?\d+',a)]
            if c in 'Zz': continue
            for i in range(0,len(v),2):
                if c in 'ML': x,y=v[i],v[i+1]
                else: x+=v[i]; y+=v[i+1]
                pts.append((x,y))
                if c=='M': c='L'
                if c=='m': c='l'
        out.setdefault(name,[]).append(pts)
    return out
def span(polys,y):
    xs=[]
    for pts in polys:
        n=len(pts)
        for i in range(n):
            (x1,y1),(x2,y2)=pts[i],pts[(i+1)%n]
            if (y1<=y<y2) or (y2<=y<y1):
                xs.append(x1+(x2-x1)*(y-y1)/(y2-y1))
    if len(xs)<2: return None
    return min(xs),max(xs)
