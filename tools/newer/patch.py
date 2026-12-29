#!/usr/bin/env python3
# python3 patch.py in.html out.html
# Adds the newer philosophers (entries_*.txt) to the Philosomap, moves the pre-1990 names into the older part
# (entries_older.txt), adds missing key works (keyworks.txt), and writes fields-new.json: tags for the fields patch.
# Anyone already on the map (same full name) is skipped, so it can run on a newer copy of the map.
import sys,json,re,sys,glob,os,unicodedata
from geom import streams,span
here=os.path.dirname(os.path.abspath(__file__))
src,out=sys.argv[1],sys.argv[2]
s=open(src,encoding='utf8').read()
def norm(t): return unicodedata.normalize('NFKD',t).encode('ascii','ignore').decode().lower().replace('.','').replace('’',"'").strip()
def obj(name):
    i=s.find(name+'{')
    if i<0 or s.count(name+'{')!=1: raise SystemExit('missing or repeated '+name)
    j=i+len(name); v,n=json.JSONDecoder().raw_decode(s[j:]); return i,j,j+n,v
_,pj,pe,P=obj('const P=')
_,wj,we,WK=obj('const WK=')
ni=s.find('NM=['); ne=s.find(']',ni)+1; NM=json.loads(s[ni+3:ne])
have={norm(v[0].split(' (')[0]) for v in P.values()}
taken=set(P)|set(re.findall(r'<option value="([^"]*)"',s[:s.find('</datalist>')]))
# entries
rows=[]
for f in sorted(glob.glob(os.path.join(here,'entries_*.txt'))):
    older=f.endswith('entries_older.txt')
    for line in open(f,encoding='utf8'):
        line=line.rstrip('\n')
        if not line or line.startswith('#'): continue
        c=line.split('|')
        if len(c)!=9: raise SystemExit('bad line in %s: %s'%(f,line[:60]))
        rows.append(dict(full=c[0],dates=c[1],st=c[2],yr=float(c[3]),tags=c[4],text=c[5],works=c[6],start=c[7],kind=c[8],older=older))
PART={'van','von','de','da','der','den','du','la','le','wa','al'}
def surname(full):
    w=full.replace(' III','').split()
    k=w[-1]; i=len(w)-2
    while i>0 and w[i].lower() in PART: k=w[i]+' '+k; i-=1
    return k
SPECIAL={'Karatani Kōjin':'Karatani','Ueda Shizuteru':'Ueda','Azuma Hiroki':'Azuma','Chen Lai':'Chen Lai','Wang Hui':'Wang Hui','Jiang Qing':'Jiang Qing','Bai Tongdong':'Bai Tongdong','Cheng Chung-ying':'Cheng Chung-ying','Ngũgĩ wa Thiong\'o':'Ngũgĩ','Abdullahi An-Na\'im':'An-Naʿim','Nasr Abu Zayd':'Abu Zayd','Eduardo Viveiros de Castro':'Viveiros de Castro','Boaventura de Sousa Santos':'Sousa Santos','Denise Ferreira da Silva':'Ferreira da Silva','Silvia Rivera Cusicanqui':'Rivera Cusicanqui','Leanne Betasamosake Simpson':'Leanne Simpson','Syed Muhammad Naquib al-Attas':'al-Attas','Frank Wilderson III':'Wilderson','Michèle Le Doeuff':'Le Doeuff','Fabien Eboussi Boulaga':'Eboussi Boulaga','Linda Tuhiwai Smith':'Tuhiwai Smith','Uday Singh Mehta':'Mehta','Emmanuel Chukwudi Eze':'Eze','Eva Feder Kittay':'Kittay','Robin Wall Kimmerer':'Kimmerer','Margaret Urban Walker':'Margaret Urban Walker','Eve Kosofsky Sedgwick':'Sedgwick','Marilyn McCord Adams':'Marilyn Adams','Robert Merrihew Adams':'Robert Adams','N. Katherine Hayles':'Hayles','M. G. F. Martin':'M. G. F. Martin','P. M. S. Hacker':'Hacker','J. Baird Callicott':'Callicott','R. Jay Wallace':'R. Jay Wallace','C. Thi Nguyen':'Nguyen','JC Beall':'Beall','Joel David Hamkins':'Hamkins','John Martin Fischer':'Fischer','Michael Della Rocca':'Della Rocca','Sarah-Jane Leslie':'Leslie','Olúfẹ́mi O. Táíwò':'Táíwò','Paul B. Preciado':'Preciado','Homi K. Bhabha':'Bhabha','D. A. Masolo':'Masolo','James C. Scott':'James C. Scott','Erik Olin Wright':'Erik Olin Wright','Deirdre McCloskey':'McCloskey','Philip J. Ivanhoe':'Ivanhoe','David B. Wong':'Wong','Paul C. Taylor':'Paul C. Taylor','Bruce Ackerman':'Ackerman'}
new=[];skipped=[]
for r in rows:
    if norm(r['full']) in have: skipped.append(r['full']); continue
    k=SPECIAL.get(r['full']) or surname(r['full'])
    if k in taken: k=r['full']
    if k in taken: skipped.append(r['full']+' (key taken)'); continue
    taken.add(k); r['key']=k; new.append(r)
# where labels already are: every text of a person or a label, as a box
occ=[]
SZ={'k0':10.5,'k1':18.5,'k2':21,'k3':25.5,'k4':34,'k5':48}
for m in re.finditer(r'<g class="(p|name)[^"]*?( k\d)?[^"]*"[^>]*>(?:<[^>]*>)*?<text x="([-\d.]+)" y="([-\d.]+)"[^>]*>([^<]*)<',s):
    cl=m.group(0); k=re.search(r' (k\d)',cl); f=SZ[k.group(1)] if k else 26
    if ' l9' in cl: f=17
    x,y,t=float(m.group(3)),float(m.group(4)),m.group(5)
    occ.append((x,y,len(t)*f*0.6/2+3,f*0.62))
# pictures after 1990
for m in re.finditer(r'<g class="ic lt l9"[^>]*><rect x="([-\d.]+)" y="([-\d.]+)" width="([-\d.]+)" height="([-\d.]+)"',s):
    x,y,w,h=map(float,m.groups()); occ.append((x+w/2,y+h/2,w/2+2,h/2+2))
# the question mark's strip, at the foot of the years since 1990
H0p=float(re.search(r'const W=2840,H0=([\d.]+),H1=([\d.]+)',s).group(1)); H1p=float(re.search(r'const W=2840,H0=([\d.]+),H1=([\d.]+)',s).group(2))
FADE=H0p-4310; YMAX=H1p-FADE*0.8
BIG={l.strip() for l in open(os.path.join(here,'big.txt'),encoding='utf8') if l.strip() and not l.startswith('#')}
# also the moments' markers and pictures are left alone by keeping off their rough boxes
AX0=json.loads(re.search(r'AX0=(\[\[.*?\]\])',s).group(1))
AX1=AX0+json.loads(re.search(r'AX1=\[\.\.\.AX0,\.\.\.(\[\[.*?\]\])\]',s).group(1))
AX1=AX1+[[2031,YMAX]]
def yAt(t,A):
    for (a,u),(b,v) in zip(A,A[1:]):
        if a<=t<=b: return u+(v-u)*(t-a)/(b-a)
    return A[-1][1]
S=streams(s)
def free(x,y,hw,hh):
    return all(abs(x-a)>=hw+w or abs(y-b)>=hh+h for a,b,w,h in occ)
placed=[];unplaced=[]
FS=10.5
for r in sorted(new,key=lambda r:(r['older'],r['full'] not in BIG,r['yr'])):
    late=not r['older']
    y0=yAt(min(max(r['yr'],1990.5),2030),AX1) if late else yAt(min(r['yr'],1988),AX0)
    r['big']=late and r['full'] in BIG; fs=17 if r['big'] else FS
    hw=len(r['key'])*fs*0.6/2+3; hh=fs*0.62
    best=None
    for dy in [0]+[d*sg for d in range(4,600,4) for sg in (1,-1)]:
        y=y0+dy
        if late and not (4318<=y<=YMAX): continue
        if not late and not (3300<=y<=4300): continue
        sp=[span(S[n],y) for n in S if n==r['st'] or n.startswith(r['st'])]
        sp=[q for q in sp if q]
        if not sp: continue
        a,b=sp[0]
        if b-a<2*hw: 
            if b-a<hw: continue
        c=(a+b)/2; xs=sorted({round(a+hw+i*6,1) for i in range(int((b-a-2*hw)/6)+1)} or {c},key=lambda x:abs(x-c))
        for x in xs:
            if free(x,y,hw,hh): best=(x,y); break
        if best: break
    if not best: unplaced.append(r['full']); continue
    r['x'],r['y']=best; occ.append((best[0],best[1],hw,hh)); placed.append(r)
# edits, each must match
def once(a,b):
    global s
    n=s.count(a)
    if n!=1: raise SystemExit('%d matches: %s'%(n,a[:80]))
    s=s.replace(a,b)
esc=lambda t:t.replace('&','&amp;').replace('"','&quot;').replace('<','&lt;')
# 1 the labels, after the last person label
last=list(re.finditer(r'<g class="p [^"]*"[^>]*>(?:<text[^>]*>[^<]*</text>)</g>',s))[-1]
G=''.join('\n<g class="p %s" data-s="%s" role="button" tabindex="-1" data-n="%s"><text x="%.1f" y="%.1f">%s</text></g>'%('k0' if r['older'] else 'k1 l9' if r['big'] else 'k0 l9',r['st'],esc(r['key']),r['x'],r['y'],esc(r['key'])) for r in placed)
s=s[:last.end()]+G+s[last.end():]
# 2 the names in the first search box, in order
dl_a=s.find('<datalist id="who">'); dl_b=s.find('</datalist>',dl_a)
opts=re.findall(r'<option value="[^"]*"(?: data-n="[^"]*")?>',s[dl_a:dl_b])
def okey(o): return norm(re.search(r'value="([^"]*)"',o).group(1).lstrip('ʿ'))
for r in placed:
    if r['key']==surname(r['full']) or r['key']==SPECIAL.get(r['full']): opt='<option value="%s">'%esc(r['key'])
    else:
        sn=surname(r['full']); given=r['full'][:len(r['full'])-len(sn)].strip()
        opt='<option value="%s, %s" data-n="%s">'%(esc(sn),esc(given),esc(r['key'])) if given else '<option value="%s">'%esc(r['key'])
    opts.append(opt)
opts.sort(key=okey)
s=s[:dl_a]+'<datalist id="who">'+''.join(opts)+s[dl_b:]
# 3 bios, key works and the list of names
_,pj,pe,_P=obj('const P=')
P2=dict(P)
for r in placed: P2[r['key']]=[r['full'],r['dates'],r['text']]
s=s[:pj]+json.dumps(P2,ensure_ascii=False)+s[pe:]
_,wj,we,_W=obj('const WK=')
W2=dict(WK)
for r in placed: W2[r['key']]=[r['works'],r['kind'],r['start'],r['start']+' '+surname(r['full']),'']
# key works missing from older sheets: name|work to add
kw_done=[];kw_miss=[]
for line in open(os.path.join(here,'keyworks.txt'),encoding='utf8'):
    if not line.strip() or line.startswith('#'): continue
    k,w=line.rstrip('\n').split('|')
    if k not in W2: kw_miss.append(k); continue
    cur=W2[k][0]
    if norm(w.split(' (')[0]) in norm(cur): continue
    items=[i.strip() for i in cur.rstrip('.').split(';')]
    yr=lambda i:int((re.findall(r'\((?:[^)]*?)(\d{4})',i) or ['9999'])[0])
    items.append(w); items.sort(key=yr); W2[k]=[ '; '.join(items)]+W2[k][1:]; kw_done.append(k)
s=s[:wj]+json.dumps(W2,ensure_ascii=False)+s[we:]
ni=s.find('NM=['); ne=s.find(']',ni)+1; NM=json.loads(s[ni+3:ne])
BG=[r for r in placed if r['big']]; LATE=BG+[r for r in placed if not r['older'] and not r['big']]; OLD=[r for r in placed if r['older']]
A=len(NM); A2=A+len(BG); B=A+len(LATE); C=B+len(OLD)
s=s[:ni+3]+json.dumps(NM+[r['key'] for r in LATE+OLD],ensure_ascii=False)+s[ne:]
# 4 the page decides who is small print and who is after 1990 by place in NM: add the new ranges
once('const N0=500,N1=1000,N2=1100,SINCE=i=>i>=N1&&i<N2||i===1139,vis=i=>SINCE(i)?late:i<N0||i>=N2||all',
 'const N0=500,N1=1000,N2=1100,N3=%d,N6=%d,N4=%d,N5=%d,SMALL=i=>i>=N0&&i<N1||i>=N6&&i<N5,SINCE=i=>i>=N1&&i<N2||i===1139||i>=N3&&i<N4,vis=i=>i>=N6&&i<N4?late&&all:SINCE(i)?late:!SMALL(i)||all'%(A,A2,B,C))
once('#map .l9{font-size:17px}','#map .l9{font-size:17px}#map .k0.l9{font-size:10.5px}')
# turning Detail off leaves the years since 1990 open
once('if(!k)clear();layers(false,false);if(k)seen(g)?again():clear()}','if(!k)clear();layers(false,late);if(k)seen(g)?again():clear()}')
once('const need=(...I)=>{if(I.some(i=>i>=N0&&i<N1)&&!all)small_();','const need=(...I)=>{if(I.some(SMALL)&&!all)small_();')
if 'if(fr&&!all&&I.some(i=>i>=N0&&i<N1))small_();' in s:
    once('if(fr&&!all&&I.some(i=>i>=N0&&i<N1))small_();','if(fr&&!all&&I.some(SMALL))small_();')
once('${N1-N0} more philosophers','${N1-N0+%d+(late?%d:0)} more philosophers'%(len(OLD),B-A2))
once("say('Since 1990','100 contemporary philosophers.","say('Since 1990','More contemporary philosophers.")
once('Zoom in for 500 more,','Zoom in for %d more,'%(500+len(OLD)))
once('And 100 newer ones are waiting past 1990.','And there are more past 1990.')
# 5 fields and religious traditions, where the fields patch is already on the page
ftag={}
for r in placed:
    t=r['tags'].replace(';',' ').split(); f=[x for x in t if x.islower()]; rel=[x for x in t if x.isupper()]
    ftag[r['key']]=(f,rel[:1])
fa=s.find('const FT=')
fdone=0
if fa>=0:
    FD=json.load(open(sys.argv[3] if len(sys.argv)>3 else os.path.join(here,'..','..','philosomap-fields','fields.json'),encoding='utf8'))
    name={c[0]:c[1] for c in FD['fields']+FD['traditions']}
    dec=json.JSONDecoder(); FT,end=dec.raw_decode(s,fa+9)
    idx={k:i for i,k in enumerate(NM+[r['key'] for r in LATE+OLD])}
    byname={g[0]:g for g in FT}
    for k,(f,rel) in ftag.items():
        for c in f+rel:
            g=byname.get(name.get(c))
            if g is None: continue
            g[3]=sorted(set(g[3])|{idx[k]}); fdone+=1
    s=s[:fa+9]+json.dumps(FT,ensure_ascii=False).replace('<','\\u003c')+s[end:]
open(out,'w',encoding='utf8').write(s)
print('fields tags added:',fdone)
# tags for the fields patch
tags={}
for r in placed:
    t=r['tags'].replace(';',' ').split(); f=[x for x in t if x.islower()]; rel=[x for x in t if x.isupper()]
    tags[r['key']]=' '.join(f)+(';'+rel[0] if rel else '')
json.dump(tags,open(os.path.join(here,'fields-new.json'),'w'),ensure_ascii=False,indent=0)
json.dump([{k:r[k] for k in ('key','full','dates','st','yr','x','y','older')} for r in placed],open(os.path.join(here,'placed.json'),'w'),ensure_ascii=False,indent=0)
print('added',len(BG),'better-known newer,',len(LATE)-len(BG),'more newer and',len(OLD),'older; skipped (already on map):',skipped,'; could not place:',unplaced,'; key works added to',len(kw_done),'; key works for names not on map:',kw_miss)
