# python3 surgeon.py in.html out.html (after patch.py) : the gruesome transplant scene, in place of the quiet one.
import sys,os
D=os.path.dirname(os.path.abspath(__file__));s=open(sys.argv[1],encoding='utf8').read()
for m in ("// Thomson's transplant surgeon","// a trolley scene for the sequence"):assert s.count(m)==1,m
a=s.index("// Thomson's transplant surgeon");b=s.index('// a trolley scene for the sequence')
s=s[:a]+open(os.path.join(D,'surgeon.js'),encoding='utf8').read()+s[b:]
open(sys.argv[2],'w',encoding='utf8').write(s);print('ok')
