from lists import *
from collections import Counter
om=sp(onmap); print("onmap",len(om))
for k,v in new.items(): print("new",k,len(sp(v)))
nw=[x for v in new.values() for x in sp(v)]; print("new total",len(nw))
for k,v in cut.items(): print("cut",k,len(sp(v)))
ct=[x for v in cut.values() for x in sp(v)]; print("cut total",len(ct))
allx=om+nw+ct+added12
print("dups",[k for k,c in Counter(allx).items() if c>1])
for x in left_out13+back6+drop6: 
    if x not in ct+added12: print("missing ref",x)
final=om+nw+[x for x in ct if x not in left_out13]+added12
final=[x for x in final if x not in drop6]+back6
print("final",len(final),len(set(final)))
