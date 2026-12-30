import json
from late import *
Z=json.load(open('late.json'));A=late_items(False)+late_items(True);k=lambda t:('k0:' if t.kind==3 else '')+t.n
R=[(x+r[0],y+r[1],x+r[2],y+r[3],t.n) for t in A for x,y in[Z[k(t)]] for r in t.r];t=next(t for t in A if t.n=='Maldonado-Torres');b=None
for x in range(2694,2840,3):
    for y in range(int(t.y0)-90,int(t.y0)+90,3):
        q=(x+t.r[0][0],y+t.r[0][1],x+t.r[0][2],y+t.r[0][3]);w=st['latam'][round(y/6)]
        if q[0]<w[1]+4 or q[2]>w[2]-4: continue
        if any(q[0]-3<r[2] and q[2]+3>r[0] and q[1]-2<r[3] and q[3]+2>r[1] for r in R if r[4]!=t.n): continue
        c=abs(y-t.y0)+abs(x-t.x0)*.2
        if b is None or c<b[0]: b=(c,x,y)
print('moved',b);Z[k(t)]=[b[1],b[2]];json.dump(Z,open('late.json','w'),ensure_ascii=False)
