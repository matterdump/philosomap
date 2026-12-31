"""Fetch the quiz's portraits and emojis again.   python3 bright/portraits/refresh.py [folder with philquiz in it]

Without a folder it takes them from philquiz's main branch on GitHub. It writes, next to itself:
  people.js   everyone's emoji, how it moves and why it's theirs, under the name the map uses
  faces.js    the code that draws the portraits, as it stands in the quiz
  moves.css   the movements of both
Nothing in those three is written by hand. Change the quiz, then run this. It only needs Python 3.

People on the map who aren't in the quiz have their emoji in more.json, which is written by hand and which this only reads.
"""
import json,os,re,sys,unicodedata,urllib.request
H=os.path.dirname(os.path.abspath(__file__));RAW='https://raw.githubusercontent.com/matterdump/philquiz/main/'
def get(f):
    if len(sys.argv)>1: return open(os.path.join(sys.argv[1],f),encoding='utf8').read()
    return urllib.request.urlopen(RAW+f).read().decode('utf8')
quiz=get('index.html');Q=json.loads(get('philosophers.json'));page=open(H+'/../../index.html',encoding='utf8').read()

# ---- who is who. The quiz and the map mostly write a name the same way. Where they don't, the full name settles it, as in the map's own #who= links
P,_=json.JSONDecoder().raw_decode(page,page.index('const P={')+8)
on=set(re.findall(r'class="p[^"]*"[^>]*data-n="([^"]*)"',page));assert on and on<=set(P)
alias=json.loads(re.search(r'ALIAS=(\{[^}]*\}),OFF',quiz)[1]);off=set(json.loads(re.search(r'OFF=new Set\((\[.*?\])\)',quiz)[1]))
def plain(t): return re.sub("['’‘ʼʿʾ]",'',re.sub('[\u0300-\u036f]','',unicodedata.normalize('NFD',t))).lower().replace('ł','l').replace('ø','o').replace('æ','ae')
short={plain(n):n for n in on};full={}
for n in on: full.setdefault(plain(P[n][0]),[]).append(n)
OUT={};lost=[]
for p in Q:
    if p['n'] in off: continue
    n=alias.get(p['n'],p['n']);f=full.get(plain(n),[])
    m=n if n in on else short.get(plain(n)) or (f[0] if len(f)==1 else None)
    if not m or m in OUT: lost.append(p['n']);continue
    OUT[m]=[*(p.get('i') or ['','','','']),*([p['n']] if p['n']!=m else [])]
# whoever isn't in the quiz gets what more.json says. Once they're in the quiz, the quiz's own emoji is used
more=json.load(open(H+'/more.json',encoding='utf8'));there=len(OUT);gone=[n for n in more if n not in on]
for n,i in more.items():
    if n in on: OUT.setdefault(n,i)
dump=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
top="// Made by refresh.py from matterdump/philquiz. Don't edit it here: change the quiz and run that again\n"
open(H+'/people.js','w',encoding='utf8').write(top+'// name on the map: [emoji, movement, extras beside it, why, name in the quiz where it differs]\nwindow.brightPeople={\n'+',\n'.join(dump(k)+':'+dump(OUT[k]) for k in sorted(OUT))+'\n}\n')

# ---- the code that draws the portraits, whole
a=quiz.index('const FACES=(()=>{');b=quiz.index('})();',quiz.index('return{svg:n=>',a))+5
open(H+'/faces.js','w',encoding='utf8').write(top+quiz[a:b].replace('const FACES=','window.brightFaces=',1)+'\n')

# ---- the movements. They only count inside .br-coin, and their names get br- in front, so that they can't meet the map's own
css=re.sub(r'/\*.*?\*/','','\n'.join(s for s in re.findall(r'<style>(.*?)</style>',quiz,re.S) if '.m-hop' in s),flags=re.S)
rules=[];i=0
while (j:=css.find('{',i))>=0:
    d,k=1,j+1
    while d: d+={'{':1,'}':-1}.get(css[k],0);k+=1
    rules.append((css[i:j].strip(),css[j+1:k-1]));i=k
frames={s.split()[1]:body for s,body in rules if s.startswith('@keyframes')}
own=re.compile(r'\.(em|white|dark|mv|m-[a-z]+|ey|smk|emb|bfw?|dk|gw|flm|mst|tsl|gl)\b')
def rename(body): return re.sub(r'(animation(?:-name)?:)([^;}]*)',lambda m:m[1]+re.sub(r'(?<![\w.-])('+'|'.join(sorted(frames,key=len,reverse=True))+r')(?![\w-])',r'br-\1',m[2]),body)
keep=[]
for s,body in rules:
    if s.startswith('@') or not all(own.match(x.strip()) for x in s.split(',')): continue
    keep.append(s+'{'+rename(body)+'}')
text='\n'.join(keep);used=set();todo=set(re.findall(r'br-([a-z]+)',text))
while todo: n=todo.pop();used.add(n);todo|=set(re.findall(r'animation[^;}]*br-([a-z]+)',frames[n]))-used
open(H+'/moves.css','w',encoding='utf8').write('/* Made by refresh.py from matterdump/philquiz. Don\'t edit it here */\n.br-coin{\n'+text+'\n}\n'+'\n'.join('@keyframes br-'+n+'{'+frames[n]+'}' for n in sorted(used))+'\n')
none=sorted(on-{n for n in OUT if OUT[n][0]})
print(f'{there} of the {len(on)} people on the map are in the quiz.'+(f' No emoji anywhere, so add one to more.json: {", ".join(none)}.' if none else ' The others have an emoji from more.json.')+(f' In more.json, but not on the map: {", ".join(gone)}.' if gone else '')+(f' In the quiz, but not found on the map: {", ".join(lost)}' if lost else ''))
