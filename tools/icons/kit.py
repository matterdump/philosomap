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
