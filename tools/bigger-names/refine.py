import sys;sys.path.insert(0,'.');from build import *
OWNERS={'Asaṅga','Ibn Bājja','Hume','Kant','(clock)','Brentano','Husserl','Plethon','Ficino','C. I. Lewis','Quine'}
it=float(sys.argv[1]);T_=float(sys.argv[3]);M=json.load(open('main.json'));I,_=main_items();F=fixtures();J=I+F;L=lines_main();AR=M['arrows']
for t in I:
    if t.n in OWNERS: t.mv=False
st={k:tuple(v) for k,v in M['pos'].items()}
for k,v in EXTRA.get('start',{}).items(): st[k]=tuple(v)
if len(sys.argv)>4: AR=arrows(J,[st[t.n] for t in J])
K=I+F+arrow_boxes(AR);pos=best('r',K,springs(K),L,it,st,T=T_);show(K,pos,L)
json.dump({'pos':{t.n:p for t,p in zip(J,pos)},'arrows':AR},open('main.json','w'),ensure_ascii=False)
