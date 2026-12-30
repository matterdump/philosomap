import sys;sys.path.insert(0,'.');from build import *
it=float(sys.argv[1]);SRC='before.html'
I,note=main_items();print('smaller than planned:',note);print('two lines:',[(t.n,t.wrap) for t in I if t.wrap]);F=fixtures();L=lines_main();J=I+F
pos=best(f'a{sys.argv[2]}',J,springs(J),L,it);show(J,pos,L)
OWNERS={'Asaṅga','Ibn Bājja','Hume','Kant','(clock)','Brentano','Husserl','Plethon','Ficino','C. I. Lewis','Quine'}
for k in range(2):
    AR=arrows(J,pos);st={t.n:p for t,p in zip(J,pos)}
    for t in I:
        if t.n in OWNERS: t.mv=False
    K=I+F+arrow_boxes(AR)
    # what holds an arrow stays put, so the arrow still fits
    pos=best(f'b{k}',K,springs(K),L,it*.6,st,T=4 if k==0 else 2)[:len(J)];show(K,pos+[(0,0)]*(len(K)-len(J)),L)
    if k==0:
        for t in I:
            if t.n in OWNERS: t.mv=True
json.dump({'pos':{t.n:p for t,p in zip(J,pos)},'arrows':AR},open('main.json','w'),ensure_ascii=False)
build(SRC,'index.html',J,pos,AR)
