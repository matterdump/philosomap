# python3 reading.py in.html out.html (after patch.py) : the trolley sequence ends with Foot's paper and Thomson's.
import sys,json
s=open(sys.argv[1],encoding='utf8').read()
def once(a,b):
    global s
    n=s.count(a);assert n==1,(n,a[:90]);s=s.replace(a,b)
foot=['Philippa Foot, “The Problem of Abortion and the Doctrine of the Double Effect” (1967)','https://philarchive.org/rec/FOOTPO-2','','https://philarchive.org/archive/FOOTPO-2','Where the runaway tram first turns up, in a paper about abortion and the doctrine of double effect.']
th=['Judith Jarvis Thomson, “The Trolley Problem” (1985)','https://cps-vo.org/sites/cps-vo.org/files/cpsvo_file_nodes/Thomson_1985_The_Trolley_Problempdf.pdf','','https://cps-vo.org/sites/cps-vo.org/files/cpsvo_file_nodes/Thomson_1985_The_Trolley_Problempdf.pdf','Where the loop comes from. It asks whether using someone as a means makes the difference, the idea at the heart of double effect.']
once('const SRC={','const SRC={"trolleyfoot":'+json.dumps([foot],ensure_ascii=False)+',"trolleythomson":'+json.dumps([th],ensure_ascii=False)+',')
once("root.append(readIt(k, Q.end.src));","if (k === 'trolley') root.append(readIt('trolleyfoot', foot0), readIt('trolleythomson', thom0), play(k)); else root.append(readIt(k, Q.end.src));")
once("const end = () => { for (const p of Q.end.p)","const foot0 = "+json.dumps(foot[0],ensure_ascii=False)+", thom0 = "+json.dumps(th[0],ensure_ascii=False)+";\n  const end = () => { for (const p of Q.end.p)")
open(sys.argv[2],'w',encoding='utf8').write(s);print('ok')
