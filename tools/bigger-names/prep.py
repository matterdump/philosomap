import json,re,math,subprocess,sys,numpy as np
from scipy.ndimage import distance_transform_edt as dt
g=json.load(open('geo.json'));html=open('before.html',encoding='utf8').read()
bb=lambda r:(min(a[0] for a in r),min(a[1] for a in r),max(a[2] for a in r),max(a[3] for a in r))
P={x['n']:x for x in g['p']};KS=list(g['st'])
def jsmap(name):
    i=re.search(r'\b'+name+r'=\{',html).start();j=html.index('};',i);return html[i:j]
NM=json.loads(re.search(r'NM=(\[.*?\])[,;]',html,re.S)[1])
RI={}
for k,v,f in re.findall(r'"?(\w+)"?: ?\[([^\]]*)\](\.map)?',jsmap('RI')): RI[k]=re.findall(r'"([^"]+)"',v) if f else [NM[int(i)] for i in re.findall(r'\d+',v) if int(i)<len(NM)]
LB=dict(re.findall(r'"?(\w+)"?: ?"([^"]+)"',jsmap('LB')))
SZ={1:29,2:32,3:38,4:49,5:67,0:10.5}   # new sizes: 18.5, 21, 25.5, 34, 48 before
LBL=1.25
ICS={'trolley':1.15,'school':1.35,'way':1.4,'barber':1.4,'leviathan':1.2,'sisyphus':1.4,'foxhog':1.4,'demon':1.3,'dice':1.35,'eagle':1.15,'leap':1.25,'turing':1.4,'gavagai':1.4,'beetle':1.35,'panopticon':1.15,'ghost':1.35,'temple':1.2}
FIXN={'Early Wittgenstein':(1903,2961,35.7),'Later Wittgenstein':(1972,3388,49),'Schlick':(1652,2960,32),'Carnap':(1652,3005,38),'Gödel':(1595,3054,38),'Neurath':(1702,3054,32)}
VC=(1652,3006,125);TURN=(1950,2943,2014,3340)
FL=[]
for f in('lum','dark','mtn'):
    a=np.array([[int(c) for c in r] for r in g['fields'][f]]);FL.append(np.where(a>0,dt(a),-dt(1-a))*10)
FH,FW=FL[0].shape
def sd(f,x,y): return FL[f][min(FH-1,max(0,int(y/10))),min(FW-1,max(0,int(x/10)))]
def width(s,y):
    r=g['st'][s];i=min(range(len(r)),key=lambda i:abs(r[i][0]-y));w=r[i][2]-r[i][1]
    if s in('crit','analytic') and y>3222:w-=50
    return w
EXTRA=json.load(open('hand.json'))   # hand-set sizes, wraps, positions, pins
class T: small=False;wrap=None;lh=None;f=None;boss=None
def text_item(x,size,wrap=None):
    """boxes of a name relative to its centre, at a new size; wrap = list of lines"""
    f=size/x['fs'];cx,cy=((lambda b:((b[0]+b[2])/2,(b[1]+b[3])/2))(bb(x['r'])))
    if not wrap:
        return [[(r[0]-cx)*f,(r[1]-cy)*f,(r[2]-cx)*f,(r[3]-cy)*f] for r in x['r']],None
    full=' '.join(x['tx']);W=sum(r[2]-r[0] for r in x['r'])*f;h=(x['r'][0][3]-x['r'][0][1])*f;lh=size*.95;n=len(wrap);out=[]
    for i,l in enumerate(wrap):
        w=W*len(l)/len(full)*1.06;y=(i-(n-1)/2)*lh;out.append([-w/2,y-h/2,w/2,y+h/2])
    return out,lh  # lines sit a little closer than the type size
def main_items():
    I=[];note=[]
    for x in g['p']:
        if x['k']==0: continue
        b=bb(x['r']);cx,cy=(b[0]+b[2])/2,(b[1]+b[3])/2;t=T();t.n=x['n'];t.kind=0;t.s=x['s'];t.x0,t.y0=cx,cy;t.src=x;t.bw=b
        t.size=EXTRA['size'].get(x['n'],SZ[x['k']]);t.wrap=EXTRA['wrap'].get(x['n'])
        if x['n'] in FIXN: t.x0,t.y0,t.size=FIXN[x['n']]
        t.r,t.lh=text_item(x,t.size,t.wrap)
        w=max(r[2] for r in t.r)-min(r[0] for r in t.r);W=width(x['s'],t.y0)-14
        if w>W and x['n'] not in FIXN:
            words=' '.join(x['tx']).split(' ')
            if len(words)>1 and not t.wrap and len(x['tx'])==1:
                k=min(range(1,len(words)),key=lambda i:max(len(' '.join(words[:i])),len(' '.join(words[i:]))));t.wrap=[' '.join(words[:k]),' '.join(words[k:])];t.r,t.lh=text_item(x,t.size,t.wrap);w=max(r[2] for r in t.r)-min(r[0] for r in t.r)
            if w>W: t.size=max(x['fs']*1.05,t.size*W/w);t.r,t.lh=text_item(x,t.size,t.wrap);note.append((t.n,round(t.size/x['fs'],2)))
        if x['n'] in EXTRA['pos']: t.x0,t.y0=EXTRA['pos'][x['n']]
        if x['n'] in('Augustine','Aquinas'): t.r.append([max(r[2] for r in t.r),-3,max(r[2] for r in t.r)+36,3])   # room for his line to start
        t.mv=x['n'] not in FIXN;t.gap0=b;I.append(t)
    for x in g['name']:
        if x['k0']: continue
        b=bb(x['r']);t=T();t.n='['+x['n']+']';t.kind=1;t.s=x['s'];t.x0,t.y0=(b[0]+b[2])/2,(b[1]+b[3])/2;t.src=x;t.bw=b
        f=EXTRA['size'].get(t.n,min(LBL,max(1,(width(x['s'],t.y0)-16)/(b[2]-b[0]))));t.size=x['fs']*f;t.wrap=None;t.lh=None;t.f=f
        t.r=[[(r[0]-t.x0)*f-3.5,(r[1]-t.y0)*f-3.5,(r[2]-t.x0)*f+3.5,(r[3]-t.y0)*f+3.5] for r in x['r']];t.mv=True;I.append(t)
    for x in g['ic']:
        if x['k0']: continue
        I.append(ic_item(x,ICS.get(x['n'],1.5)))
    return I,note
def ic_item(x,f):
    t=T();t.n='('+x['n']+')';t.kind=2;t.s=x['s'];a=x['rest'];b=(min(q[0] for q in a),a[0][2],max(q[1] for q in a),a[-1][2]+4);t.x0,t.y0=(b[0]+b[2])/2,(b[1]+b[3])/2;t.src=x;t.bw=b;t.f=EXTRA['size'].get(t.n,f);t.size=None;t.mv=True;t.wrap=None
    A=[(q[0],q[2],q[1],q[2]+4) for q in x['all']];M=[]
    for q in A:
        if M and abs(M[-1][0]-q[0])<9 and abs(M[-1][2]-q[2])<9 and q[3]-M[-1][1]<=26: M[-1]=[min(M[-1][0],q[0]),M[-1][1],max(M[-1][2],q[2]),q[3]]
        else: M.append(list(q))
    t.r=[[(q[0]-t.x0)*t.f,(q[1]-t.y0)*t.f,(q[2]-t.x0)*t.f,(q[3]-t.y0)*t.f] for q in M]
    return t
def small_items():
    I=[]
    for x in g['p']:
        if x['k']: continue
        b=bb(x['r']);t=T();t.n=x['n'];t.kind=3;t.s=x['s'];t.x0,t.y0=(b[0]+b[2])/2,(b[1]+b[3])/2;t.src=x;t.bw=b;t.size=10.5;t.f=1;t.r,_=text_item(x,10.5);t.mv=True;I.append(t)
    for x in g['name']:
        if not x['k0']: continue
        b=bb(x['r']);t=T();t.n='['+x['n']+']';t.kind=5;t.s=x['s'];t.x0,t.y0=(b[0]+b[2])/2,(b[1]+b[3])/2;t.src=x;t.bw=b;t.f=1;t.size=x['fs'];t.r=[[r[0]-t.x0-1,r[1]-t.y0-1,r[2]-t.x0+1,r[3]-t.y0+1] for r in x['r']];t.mv=True;I.append(t)
    for x in g['ic']:
        if x['k0']: t=ic_item(x,1);t.small=True;I.append(t)
    return I
def fixed(n,rs):
    t=T();t.n='#'+n;t.kind=4;t.s=None;t.x0=t.y0=0;t.r=rs;t.mv=False;t.size=None;t.f=1;return t
def arrow_boxes(AR,h=4):
    F=[]
    for n,q in AR.items():
        t=np.linspace(0,1,40)[:,None];q=np.array(q,float);c=(1-t)**3*q[0]+3*(1-t)**2*t*q[1]+3*(1-t)*t*t*q[2]+t**3*q[3]
        F.append(fixed('arrow-'+n,[[min(a[0],b[0])-h/2,min(a[1],b[1])-h/2,max(a[0],b[0])+h/2,max(a[1],b[1])+h/2] for a,b in zip(c[1:-1],c[2:])]))
    return F
def fixtures():
    F=[];cx,cy,r=VC;R=[]
    for i in range(12):
        y=-r-22+i*(2*r+22)/12;h=(2*r+22)/12;ym=y+h/2;o=r+22 if ym<0 else r+3;w=math.sqrt(max(0,o*o-min(abs(y),abs(y+h))**2));R.append([cx-w,cy+y,cx+w,cy+y+h])
    F.append(fixed('circle',R))
    x0,y0,x1,y1=TURN;F.append(fixed('turn',[[x1-8,y0+30,x1+8,y1],[x1+8,y0-10,x1+40,y0+150],[x0,y0-40,x1+36,y0+8],[x1-23,y1-30,x1+23,y1+5]]))
    F.append(fixed('axial',[[531,318,1362,350]]));F.append(fixed('lum',[[1130,1966,1994,1985],[1130,1948,1192,2004],[1931,1948,1994,2004]]))
    F.append(fixed('dark',[[1262,3244,1630,3262],[1262,3163,1300,3262],[1592,3163,1630,3262]]))
    def lab(n,x,y,w,h,f=1.2): F.append(fixed(n,[[x-w*f/2,y-h*f/2,x+w*f/2,y+h*f/2]]))
    lab('axialt',947,282,343,34);lab('lumt',1554,1930,423,31);lab('darkt',1446,3214,193,25)
    return F
# moment lines: whose name each one starts from (None = the place itself)
C0=[(float(a),float(b)) for a,b in re.findall(r'<g class="ld" data-m="\d+"><path class="lh" d="M([\d.]+)[ ,]([\d.]+)H',html)]
OWN={9:('Asaṅga',36),13:('Ibn Bājja',32),23:('Kant',132),8:('Augustine',-29),15:('Aquinas',-29)}
def owners():
    o=[]
    for i,(x,y) in enumerate(C0):
        if i in OWN: o.append((OWN[i][0],OWN[i][1]));continue
        b=None
        for n,p in P.items():
            if p['k']==0 or n in('Neurath',): continue
            q=bb(p['r'])
            if q[1]-3<=y<=q[3]+3 and -2<x-q[2]<18 and (b is None or abs(x-q[2])<b[1]): b=(n,abs(x-q[2]))
        o.append((b[0],7) if b else None)
    return o
def flags(t):
    b=getattr(t,'bw',None)
    if b is None: return (0,0,0)
    cx,cy=(b[0]+b[2])/2,(b[1]+b[3])/2
    fl=[1 if sd(f,cx,cy)>0 else -1 for f in(0,1)]
    if t.kind==1: # labels only follow their middle: let them straddle
        fl=[0,0]
    m=-1
    if t.n in('(becoming)','(boohurrah)','(web)'): fl=[fl[0],0]
    return (fl[0],fl[1],m)
def springs(I,near=190,gap=70,w=.012,small=False):
    out=[];N=[t for t in I if t.kind!=4];ix={id(t):i for i,t in enumerate(I)}
    ext=lambda t:bb(t.r)
    def target(a,b):
        A,B=a.bw,b.bw;ea,eb=ext(a),ext(b);dx=(B[0]+B[2]-A[0]-A[2])/2;dy=(B[1]+B[3]-A[1]-A[3])/2
        gx=max(B[0]-A[2],A[0]-B[2]);gy=max(B[1]-A[3],A[1]-B[3]);f=1.4
        if gx>=-4 and gx>=gy*1.0: # side by side
            tx=((ea[2]-eb[0]) if dx>0 else (ea[0]-eb[2]))+(1 if dx>0 else -1)*max(gx,4)*1.15;ty=dy*(1.2 if gx<40 else 1)
        else:
            ty=((ea[3]-eb[1]) if dy>0 else (ea[1]-eb[3]))+(1 if dy>0 else -1)*max(gy,3)*1.05;tx=dx*f
        return tx,ty,max(gx,gy)
    free=set(EXTRA['pos'])
    for i,a in enumerate(N):
        for b in N[:i]:
            if a.s!=b.s or 2 in(a.kind,b.kind) or a.n in free or b.n in free: continue
            if small and not(a.mv or b.mv): continue
            d=math.hypot(a.x0-b.x0,(a.y0-b.y0)*1.3)
            if d>(near if not small else 75): continue
            tx,ty,gp=target(a,b)
            if gp>gap: continue
            out.append((ix[id(a)],ix[id(b)],tx,ty,w*(1 if gp<40 else .6),0))
    names={t.n:t for t in N}
    for a in N:
        if a.kind!=2 or not a.mv: continue
        k=a.n[1:-1];c=[names[n] for n in RI.get(k,[]) if n in names]+([names['['+LB[k]+']']] if '['+LB.get(k,'')+']' in names else [])
        c.sort(key=lambda b:target(a,b)[2]);near_=sorted((b for b in N if b.kind in(0,1,3) and b.s==a.s),key=lambda b:target(a,b)[2])
        use=[(c[0],.02)] if c else [(near_[0],.015)]
        for b in near_[:2]:
            if b is not use[0][0]: use.append((b,.012))
        a.boss=use[0][0].n
        for q,(b,wt) in enumerate(use): tx,ty,_=target(a,b);out.append((ix[id(a)],ix[id(b)],tx,ty,wt,0 if q else (.07 if a.small else .3)))
    return out
def write(path,I,sp,lines,start=None):
    ix={t.n:i for i,t in enumerate(I)};o=[str(len(I))]
    for t in I:
        x,y=(start or {}).get(t.n,(t.x0,t.y0));fl=flags(t) if t.kind!=4 else (0,0,0)
        wy={0:1,1:.3,2:.15,3:.8,4:0,5:.5}[t.kind];wx={0:1.6,1:.8,2:.3,3:.5,4:0,5:.5}[t.kind];lw={0:1,1:.12,2:.18,3:1,4:0,5:.5}[t.kind]
        wy*=EXTRA.get('wy',{}).get(t.n,1)
        o.append(' '.join(map(str,[3 if t.kind==5 else t.kind,KS.index(t.s) if t.s else -1,int(t.mv),x,y,t.x0,t.y0,wy,wx,lw,*fl,len(t.r)]+[round(v,2) for r in t.r for v in r])))
    o.append(str(len(sp)));o+=[f'{a} {b} {x:.1f} {y:.1f} {w} {q}' for a,b,x,y,w,q in sp]
    o.append(str(len(lines)));o+=[f'{ix[n] if n else -1} {off} {x} {y}' for n,off,x,y in lines]
    o.append(str(len(KS)))
    for k in KS: r=g['st'][k];o.append(f'{r[0][0]} 6 {len(r)} '+' '.join(f'{a} {b}' for _,a,b in r))
    o.append(f'{FW} {FH}')
    for f in FL: o.append(' '.join(f'{v:.0f}' for v in f.ravel()))
    open(path,'w').write('\n'.join(o))
def lines_main():
    L=[]
    for i,o in enumerate(owners()):
        x,y=C0[i]
        if i==34: L.append((None,0,VC[0],VC[1]+VC[2]))
        elif o: 
            cy=(lambda b:(b[1]+b[3])/2)(bb(P[o[0]]['r']));L.append((o[0],o[1],x,0))
        else: L.append((None,0,x,y))
    return L
