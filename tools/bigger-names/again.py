import sys;sys.path.insert(0,'.');from build import *
OWNERS={'Asaṅga','Ibn Bājja','Hume','Kant','(clock)','Brentano','Husserl','Plethon','Ficino','C. I. Lewis','Quine'}
it=float(sys.argv[1]);M=json.load(open('main.json'));I,_=main_items();F=fixtures();J=I+F;L=lines_main();st={k:tuple(v) for k,v in M['pos'].items()}
for k in ['Buddha','Zhu Xi','Socrates','Plethon','Nezahualcóyotl','Darwin','Marx','Confucius','Aquinas']: t=next(t for t in I if t.n==k);st[k]=(st[k][0],t.y0)
pos=best('f',J,springs(J),L,it,st,T=float(sys.argv[3]));show(J,pos,L)
AR=arrows(J,pos);st={t.n:p for t,p in zip(J,pos)}
for t in I:
    if t.n in OWNERS: t.mv=False
K=I+F+arrow_boxes(AR);pos=best('g',K,springs(K),L,it*.7,st,T=2.5);show(K,pos,L)
json.dump({'pos':{t.n:p for t,p in zip(J,pos)},'arrows':AR},open('main.json','w'),ensure_ascii=False)
