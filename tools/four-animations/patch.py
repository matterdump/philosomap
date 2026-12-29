# python3 -I patch.py in.html out.html : motion for catmat, black, grandfather, whereami
import sys,os,re
src,out=sys.argv[1:3];L=open(src,encoding='utf8').read()
new=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'new.js'),encoding='utf8').read().rstrip().rstrip(',')
mark='\n});\nconst all=new Map()'
assert L.count(mark)==1
for k in ['catmat','black','grandfather','whereami']: assert '\n'+k+':p=>' not in L,k
L=L.replace(mark,',\n'+new+mark)
# Jones: take the device square and its pins off the face
a=L.index('data-t="black"');b=L.index('<g class="ic',a)
seg,n=re.subn(r'<path fill="var\(--h\)" d="M128 90H172V128H128Z"/><path [^>]*d="M120 100H110[^"]*"/>','',L[a:b]);assert n==1
L=L[:a]+seg+L[b:]
open(out,'w',encoding='utf8').write(L);print('ok')
