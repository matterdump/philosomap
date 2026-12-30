from prep import *
import bisect
tk=json.load(open('../ticks.json'));yr=lambda t:(lambda n:1-n if 'BCE' in t else n)(int(t.split()[0]));TY=[y for _,y in tk];TV=[yr(t) for t,_ in tk]
def year(y): i=min(max(bisect.bisect(TY,y)-1,0),len(TY)-2);return TV[i]+(y-TY[i])*(TV[i+1]-TV[i])/(TY[i+1]-TY[i])
M=json.load(open('main.json'))['pos'];I,_=main_items();r=[]
for t in I:
    if t.kind: continue
    b=t.bw;y0=(b[1]+b[3])/2;y=M[t.n][1];r.append((abs(year(y)-year(y0)),t.n,round(year(y0)),round(year(y)),round(y-y0)))
r.sort(reverse=True);v=[x[0] for x in r];n=len(v);print(n,'median %.1f  90%% %.1f  >25y %d'%(v[n//2],v[n//10],sum(x>25 for x in v)));print([x[1:] for x in r[:26]])
L=lines_main();ys=[(M[n][1]+y if n else y,i) for i,(n,o,x,y) in enumerate(L)];new=[i for _,i in sorted(ys)];old=[i for _,i in sorted((c[1],i) for i,c in enumerate(C0))]
T=re.findall(r'\["([^"]*)", "([^"]*)", "(?:[^"\\]|\\.)*", [\d.]+, [\d.]+',re.search(r'const C=\[\[.*?\]\];',html,re.S)[0])
print('order kept:',new==old,[(T[a][0]+' '+T[a][1],T[b][0]) for a,b in zip(new,new[1:]) if old.index(a)>old.index(b)])
print('off the edge:',[(n,round(M[n][0]+bb({t.n:t for t in I}[n].r)[2]+o)) for n,o,x,y in L if n and M[n][0]+bb({t.n:t for t in I}[n].r)[2]+o>2815])
