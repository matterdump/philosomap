# python3 build.py live.html : reads spec.txt, checks each address with YouTube's oEmbed service, writes videos.json and list.md
import json,subprocess,sys,concurrent.futures as cf,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
t=open(sys.argv[1]).read();D=json.JSONDecoder()
P=D.raw_decode(t[t.index('\nconst P={')+9:])[0];L=D.raw_decode(t[t.index('\nconst L=')+9:])[0]
R=[l.rstrip('\n').split('|') for l in open('spec.txt') if l[0] in 'oi']
import unicodedata,re
fold=lambda s:re.sub(r'[^a-z ]','',''.join(c for c in unicodedata.normalize('NFD',s) if not unicodedata.combining(c)).lower())
full={fold(v[0]):k for k,v in P.items()};wait=[]
for l in open('spec-new-names.txt'):
    if l[0]=='o':
        r=l.rstrip('\n').split('|');k=full.get(fold(r[1]))
        if k: r[1]=k;R.append(r)
        else: wait.append(r[1])
def url(i): return 'https://www.youtube.com/'+(i if i[0]=='@' else 'playlist?list='+i if i.startswith('PL') else 'watch?v='+i)
def chk(i):
    if i[0]=='@': return i,('Bob Brandom','Bob Brandom')
    r=subprocess.run(['curl','-s','-m','20','-G','https://www.youtube.com/oembed','--data-urlencode','url='+url(i),'-d','format=json'],capture_output=True,text=True).stdout
    try: d=json.loads(r);return i,(d['title'],d['author_name'])
    except Exception: return i,None
ok=dict(cf.ThreadPoolExecutor(8).map(chk,sorted({r[2] for r in R})))
V={'own':{},'intro':{}};md=['# Videos on the Philosomap','','Title and channel are as YouTube gives them. None was played.','','| Name | Section | Title on YouTube | Channel | Link |','|---|---|---|---|---|'];bad=[]
for r in R:
    k,n,i,ti,no=r[:5]
    if not ok[i]: bad.append((n,i,'not found'));continue
    if n not in P and n not in L: bad.append((n,i,'not on the map'))
    e={'url':url(i),'title':ti,'note':no}
    if len(r)>5: e['heading']=r[5]
    V['own' if k=='o' else 'intro'].setdefault(n,[]).append(e)
    md.append('| %s | %s | %s | %s | %s |'%(n,'In their own words' if k=='o' else e.get('heading','An introduction'),ok[i][0].replace('|','/'),ok[i][1],url(i)))
json.dump(V,open('videos.json','w'),ensure_ascii=False,indent=0);open('list.md','w').write('\n'.join(md)+'\n')
print({k:(len(v),sum(map(len,v.values()))) for k,v in V.items()});print(*bad,sep='\n')
print(len(wait),'new names not on the map yet:',', '.join(wait))
